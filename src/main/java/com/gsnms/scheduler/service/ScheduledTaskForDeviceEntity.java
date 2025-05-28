package com.gsnms.scheduler.service;

import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.utils.Constants;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.List;
import java.util.concurrent.*;

@Component
public class ScheduledTaskForDeviceEntity {

    private static final Logger LOGGER = LoggerFactory.getLogger(ScheduledTaskForDeviceEntity.class);

    // Separate thread pool for device processing to avoid blocking scheduler
    private final ExecutorService asyncExecutor = Executors.newFixedThreadPool(10, r -> {
        Thread t = new Thread(r, "device-entity-async-" + System.currentTimeMillis());
        t.setDaemon(true);
        return t;
    });

    boolean login;

    @Autowired
    private TaskScheduler taskScheduler;

    private ScheduledFuture<?> scheduledFuture;

    private String currentCronExpression;

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    @Autowired
    private SonicDeviceService sonicDeviceService;

    @Autowired
    private AdvancePacketBrokerService advancePacketBrokerService;

    public void enableScheduling(String cronExpression) {
        if (cronExpression == null || cronExpression.trim().isEmpty()) {
            LOGGER.error("Cron expression is null or empty. Cannot enable Device Process scheduling.");
            return;
        }

        this.currentCronExpression = cronExpression;
        LOGGER.info("Device Process Scheduler - Cron Expression: {}", cronExpression);

        // Cancel existing scheduler if running
        if (scheduledFuture != null && !scheduledFuture.isCancelled()) {
            scheduledFuture.cancel(false);
        }

        try {
            scheduledFuture = taskScheduler.schedule(this::executeTask, new CronTrigger(cronExpression));
            LOGGER.info("Device Process Scheduler enabled successfully with: {}", cronExpression);
        } catch (Exception e) {
            LOGGER.error("Failed to enable Device Process scheduler: {}", e.getMessage(), e);
        }
    }

    public void disableScheduling() {
        if (scheduledFuture != null) {
            LOGGER.info("Disabling Device Process scheduler");
            scheduledFuture.cancel(false);
            scheduledFuture = null;
        }
    }

    private void executeTask() {
        try {
            Iterable<DevicesEntity> deviceList = deviceRepository.findAll();

            // Convert to lists
            List<DevicesEntity> deviceEntityList = new ArrayList<>();
            deviceList.forEach(deviceEntityList::add);

            // Process devices asynchronously - DON'T block the scheduler thread
            CompletableFuture<Void> sonicProcessing = processSonicDevicesAsync(deviceEntityList);

            // Let them run in background - scheduler thread returns immediately
            CompletableFuture.allOf(sonicProcessing)
                    .whenComplete((result, throwable) -> {
                        if (throwable != null) {
                            LOGGER.error("Error in device processing: {}", throwable.getMessage(), throwable);
                        } else {
                            LOGGER.debug("Device processing completed successfully");
                        }
                    });
        } catch (Exception e) {
            LOGGER.error("Error in executeTask: {}", e.getMessage(), e);
        }
    }

    private CompletableFuture<Void> processSonicDevicesAsync(List<DevicesEntity> deviceEntityList) {
        return CompletableFuture.runAsync(() -> {
            if (!deviceEntityList.isEmpty()) {
                deviceEntityList.parallelStream()
                        .filter(device -> device.getDeviceId() != null
                                && "Reachable".equalsIgnoreCase(device.getStatus())
                                && Constants.SONIC.equalsIgnoreCase(device.getOsVersion()))
                        .forEach(this::processSonicDevice);
            }
        }, asyncExecutor);
    }

    private void processSonicDevice(DevicesEntity device) {
        try {
            List<CompletableFuture<Void>> futures = Arrays.asList(
                    CompletableFuture.runAsync(() -> safeExecute(() -> sonicDeviceService.updateSonicDevice(device)), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> sonicDeviceService.updateSonicDeviceRuleInfo(device.getDeviceId())), asyncExecutor)
            );

            // Wait for all SONIC operations to complete (with timeout)
            CompletableFuture.allOf(futures.toArray(new CompletableFuture[0]))
                    .get(30, TimeUnit.SECONDS);
        } catch (Exception e) {
            LOGGER.error("Error processing SONIC device {}: {}", device.getDeviceId(), e.getMessage());
        }
    }

    /**
     * Safe execution wrapper to prevent individual operation failures from crashing the whole process
     */
    private void safeExecute(Runnable operation) {
        try {
            operation.run();
        } catch (Exception e) {
            LOGGER.error("Error executing operation: {}", e.getMessage());
            // Don't rethrow - let other operations continue
        }
    }

    /**
     * Cleanup method for graceful shutdown
     */
    public void shutdown() {
        disableScheduling();
        asyncExecutor.shutdown();
        try {
            if (!asyncExecutor.awaitTermination(60, TimeUnit.SECONDS)) {
                asyncExecutor.shutdownNow();
                LOGGER.warn("Device Process executor did not terminate gracefully");
            }
        } catch (InterruptedException e) {
            asyncExecutor.shutdownNow();
            Thread.currentThread().interrupt();
        }
    }
}


