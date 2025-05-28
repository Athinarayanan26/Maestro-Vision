package com.gsnms.scheduler.service;

import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.utils.Constants;
import org.json.JSONObject;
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
public class ScheduledTaskForDeviceProcessEntity {
    private static final Logger LOGGER = LoggerFactory.getLogger(ScheduledTaskForDeviceProcessEntity.class);

    // Separate thread pool for device processing to avoid blocking scheduler
    private final ExecutorService asyncExecutor = Executors.newFixedThreadPool(20, r -> {
        Thread t = new Thread(r, "device-process-async-" + System.currentTimeMillis());
        t.setDaemon(true);
        return t;
    });

    @Autowired
    private TaskScheduler taskScheduler;

    private ScheduledFuture<?> scheduledFuture;

    private String currentCronExpression;

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    @Autowired
    private AdvancePacketBrokerService advancePacketBrokerService;

    @Autowired
    private SonicDeviceService sonicDeviceService;

    public void enableScheduling(String cronExpression) {
        if (cronExpression == null || cronExpression.trim().isEmpty()) {
            LOGGER.error("Cron expression is null or empty. Cannot enable Device Process scheduling.");
            return;
        }

        this.currentCronExpression = cronExpression;
        LOGGER.info("Device Process Scheduler - Cron Expression: {}", cronExpression);

        // Cancel existing scheduler if running
        if (scheduledFuture != null && !scheduledFuture.isCancelled()) {
            LOGGER.info("Cancelling existing Device Process scheduler");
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
            Iterable<AdvancePBDeviceEntity> advanceList = advancePBDeviceRepository.findAll();

            // Convert to lists
            List<DevicesEntity> deviceEntityList = new ArrayList<>();
            deviceList.forEach(deviceEntityList::add);

            List<AdvancePBDeviceEntity> advanceEntityList = new ArrayList<>();
            advanceList.forEach(advanceEntityList::add);

            // Process devices asynchronously - DON'T block the scheduler thread

            CompletableFuture<Void> octeonProcessing = processOcteontxDevicesAsync(advanceEntityList);
            CompletableFuture<Void> sonicProcessing = processSonicDevicesAsync(deviceEntityList);

            // Let them run in background - scheduler thread returns immediately
            CompletableFuture.allOf(sonicProcessing, octeonProcessing)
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

    private CompletableFuture<Void> processOcteontxDevicesAsync(List<AdvancePBDeviceEntity> advanceEntityList) {
        return CompletableFuture.runAsync(() -> {
            if (!advanceEntityList.isEmpty()) {
                advanceEntityList.parallelStream()
                        .filter(device -> device.getDeviceId() != null
                                && "Reachable".equalsIgnoreCase(device.getStatus())
                                && Constants.OCTEONTX.equalsIgnoreCase(device.getOsVersion()))
                        .forEach(this::processOcteontxDevice);
            }
        }, asyncExecutor);
    }

    private void processSonicDevice(DevicesEntity device) {
        try {
            List<CompletableFuture<Void>> futures = Arrays.asList(
                    CompletableFuture.runAsync(() -> safeExecute(() -> sonicDeviceService.updateSonicDeviceSystemProcessInfo(device)), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> sonicDeviceService.updateSonicPacketBrokerInfo(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> sonicDeviceService.updateSonicPacketBrokerPortChannelInfo(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> sonicDeviceService.updateAdminUserDetail(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> sonicDeviceService.updateSNMPCommunity(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> sonicDeviceService.updateSonicSNMPTrapInfo(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> sonicDeviceService.updateSonicRoute(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> sonicDeviceService.updateSonicImageInfo(device.getDeviceId())), asyncExecutor)
            );

            // Wait for all SONIC operations to complete (with timeout)
            CompletableFuture.allOf(futures.toArray(new CompletableFuture[0]))
                    .get(30, TimeUnit.SECONDS);
        } catch (Exception e) {
            LOGGER.error("Error processing SONIC device {}: {}", device.getDeviceId(), e.getMessage());
        }
    }

    private void processOcteontxDevice(AdvancePBDeviceEntity device) {
        try {
            List<CompletableFuture<Void>> futures = Arrays.asList(
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateSystem(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateNetflow(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateFlowRegex(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateSflow(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateElag(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateTcpReass(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateGtpv2(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateIpReass(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateSnmp(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateRule2Action(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateFlow(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateLldp(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateInterfaces(device.getDeviceId())), asyncExecutor),
                    CompletableFuture.runAsync(() -> safeExecute(() -> advancePacketBrokerService.updateIngressGroup(device.getDeviceId())), asyncExecutor)
            );

            // Wait for all OCTEON operations to complete (with timeout)
            CompletableFuture.allOf(futures.toArray(new CompletableFuture[0]))
                    .get(30, TimeUnit.SECONDS);
        } catch (Exception e) {
            LOGGER.error("Error processing OCTEONTX device {}: {}", device.getDeviceId(), e.getMessage());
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