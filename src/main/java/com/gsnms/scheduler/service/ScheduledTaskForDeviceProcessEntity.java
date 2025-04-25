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
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ScheduledFuture;

@Component
public class ScheduledTaskForDeviceProcessEntity {
    private static final Logger LOGGER = LoggerFactory.getLogger(ScheduledTaskForDeviceProcessEntity.class);

    @Autowired
    private CronConfig cronConfig;

    @Autowired
    private TaskScheduler taskScheduler;

    private ScheduledFuture<?> scheduledFuture;

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    @Autowired
    private AdvancePacketBrokerService advancePacketBrokerService;

    @Autowired
    private SonicDeviceService sonicDeviceService;

    public void enableScheduling() {
        String cronExpression = cronConfig.getCronExpression();
        System.out.println("Original Cron Expression in Device Process: " + cronExpression);

        String convertedCronExpression = convertSecondsToMinutes(cronExpression);
        System.out.println("Converted Cron Expression: " + convertedCronExpression);
        if (scheduledFuture != null) {
            scheduledFuture.cancel(false);
        }
        scheduledFuture = taskScheduler.schedule(this::executeTask, new CronTrigger(convertedCronExpression));
    }

    private String convertSecondsToMinutes(String cronExpression) {
        // Check if cron has seconds (6 parts instead of 5)
        String[] parts = cronExpression.split(" ");

        if (parts.length == 6) {
            try {
                int seconds = Integer.parseInt(parts[0].replace("*/", ""));
                int minutes = seconds / 60; // Convert to minutes

                if (minutes == 0) minutes = 1; // Minimum interval should be 1 min

                return "0 */" + minutes + " * * * *"; // New cron format
            } catch (NumberFormatException e) {
                System.err.println("Invalid cron expression format: " + cronExpression);
            }
        }
        return cronExpression; // Return original if conversion fails
    }

    public void disableScheduling() {
        if (scheduledFuture != null) {
            scheduledFuture.cancel(false);
        }
    }

    /*  private void executeTask() {

        LOGGER.info("Device Process");
        Iterable<DevicesEntity> deviceList = deviceRepository.findAll();
        Iterable<AdvancePBDeviceEntity> advanceList = advancePBDeviceRepository.findAll();

        if (((Collection<?>) deviceList).size() > 0) {
            deviceList.forEach(device -> {
                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
                    if (device.getOsVersion().equalsIgnoreCase(Constants.SONIC)) {
                        sonicDeviceService.updateSonicDeviceSystemProcessInfo(device);
                        sonicDeviceService.updateSonicPacketBrokerInfo(device.getDeviceId());
                        sonicDeviceService.updateSonicPacketBrokerPortChannelInfo(device.getDeviceId());
                        sonicDeviceService.updateAdminUserDetail(device.getDeviceId());
                        sonicDeviceService.updateSNMPCommunity(device.getDeviceId());
                        sonicDeviceService.updateSonicSNMPTrapInfo(device.getDeviceId());
                        sonicDeviceService.updateSonicRoute(device.getDeviceId());
                        sonicDeviceService.updateSonicImageInfo(device.getDeviceId());
                    }
                }
            });
        }

        if (((Collection<?>) advanceList).size() > 0) {
            advanceList.forEach(device -> {

                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
                    if (device.getOsVersion().equalsIgnoreCase(Constants.OCTEONTX)) {
                        //advancePacketBrokerService.updateIngressGroup1(device.getDeviceId());
                        //advancePacketBrokerService.updateActions1(device.getDeviceId());

                        advancePacketBrokerService.updateSystem(device.getDeviceId());
                        advancePacketBrokerService.updateInterfaces(device.getDeviceId());

                        advancePacketBrokerService.updateNetflow(device.getDeviceId());
                        advancePacketBrokerService.updateFlowRegex(device.getDeviceId());
                        advancePacketBrokerService.updateSflow(device.getDeviceId());
                        advancePacketBrokerService.updateElag(device.getDeviceId());
                        advancePacketBrokerService.updateTcpReass(device.getDeviceId());
                        //advancePacketBrokerService.updateHttp(device.getDeviceId());
                        advancePacketBrokerService.updateGtpv2(device.getDeviceId());
                        //advancePacketBrokerService.updateSip(device.getDeviceId());
                        advancePacketBrokerService.updateIpReass(device.getDeviceId());
                        //advancePacketBrokerService.updateTcpipStack(device.getDeviceId());
                        //advancePacketBrokerService.updateSysDebug(device.getDeviceId());
                        //advancePacketBrokerService.updateGre(device.getDeviceId());
                        //advancePacketBrokerService.updateLicense(device.getDeviceId());
                        //advancePacketBrokerService.updateIngressGroup(device.getDeviceId());
                        advancePacketBrokerService.updateAcl(device.getDeviceId());
                        advancePacketBrokerService.updateSnmp(device.getDeviceId());
                        //advancePacketBrokerService.updateTcpEncap(device.getDeviceId());
                        //on demand advancePacketBrokerService.updateActions(device.getDeviceId());
                        //advancePacketBrokerService.updateHwDpdk(device.getDeviceId());
                        //advancePacketBrokerService.updateDns(device.getDeviceId());
                        advancePacketBrokerService.updateRule2Action(device.getDeviceId());
                        //advancePacketBrokerService.updateSfTm(device.getDeviceId());
                        advancePacketBrokerService.updateFlow(device.getDeviceId());
                        // ondemand advancePacketBrokerService.updateSyslog(device.getDeviceId());
                        advancePacketBrokerService.updateLldp(device.getDeviceId());
                    }
                }
            });
        }
    } */
    private void executeTask() {
        LOGGER.info("Device Process");
        Iterable<DevicesEntity> deviceList = deviceRepository.findAll();
        Iterable<AdvancePBDeviceEntity> advanceList = advancePBDeviceRepository.findAll();

        // Convert iterable to list to use parallelStream()
        List<DevicesEntity> deviceEntityList = new ArrayList<>();
        deviceList.forEach(deviceEntityList::add);

        List<AdvancePBDeviceEntity> advanceEntityList = new ArrayList<>();
        advanceList.forEach(advanceEntityList::add);

        // Parallel stream for device list
        if (!deviceEntityList.isEmpty()) {
            deviceEntityList.parallelStream().forEach(device -> {
                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
                    if (device.getOsVersion().equalsIgnoreCase(Constants.SONIC)) {

                        List<CompletableFuture<Void>> futures = Arrays.asList(
                                CompletableFuture.runAsync(() -> sonicDeviceService.updateSonicDeviceSystemProcessInfo(device)),
                                CompletableFuture.runAsync(() -> sonicDeviceService.updateSonicPacketBrokerInfo(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> sonicDeviceService.updateSonicPacketBrokerPortChannelInfo(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> sonicDeviceService.updateAdminUserDetail(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> sonicDeviceService.updateSNMPCommunity(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> sonicDeviceService.updateSonicSNMPTrapInfo(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> sonicDeviceService.updateSonicRoute(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> sonicDeviceService.updateSonicImageInfo(device.getDeviceId()))
                        );
                        // Wait for all tasks to complete
                        CompletableFuture.allOf(futures.toArray(new CompletableFuture[0])).join();

                    }
                }
            });
        }


        // Parallel stream for advance list
        if (((Collection<?>) advanceEntityList).size() > 0) {
            (advanceEntityList).parallelStream().forEach(device -> {
                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
                    if (device.getOsVersion().equalsIgnoreCase(Constants.OCTEONTX)) {
                        long startTime = System.nanoTime();  // Start timer

                        List<CompletableFuture<Void>> futures = Arrays.asList(
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateSystem(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateNetflow(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateFlowRegex(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateSflow(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateElag(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateTcpReass(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateGtpv2(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateIpReass(device.getDeviceId())),
                                //CompletableFuture.runAsync(() -> advancePacketBrokerService.updateAcl(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateSnmp(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateRule2Action(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateFlow(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateLldp(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateInterfaces(device.getDeviceId())),
                                CompletableFuture.runAsync(() -> advancePacketBrokerService.updateIngressGroup(device.getDeviceId()))
                        );

                        // Wait for all tasks to complete
                        CompletableFuture.allOf(futures.toArray(new CompletableFuture[0])).join();

                        long endTime = System.nanoTime();  // End timer
                        long durationInMillis = (endTime - startTime) / 1_000_000;
                        System.out.println("Execution time: " + durationInMillis + " ms");
                    }
                }
            });
        }
    }
}