package com.gsnms.scheduler.service;

import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.utils.Constants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.concurrent.ScheduledFuture;

@Component
public class ScheduledTaskForDeviceProcessEntity {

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
        if (scheduledFuture != null) {
            scheduledFuture.cancel(false);
        }
        scheduledFuture = taskScheduler.schedule(this::executeTask, new CronTrigger(cronExpression));
    }

    public void disableScheduling() {
        if (scheduledFuture != null) {
            scheduledFuture.cancel(false);
        }
    }

    private void executeTask() {
     //   Iterable<DevicesEntity> deviceList = deviceRepository.findAll();


        Iterable<AdvancePBDeviceEntity> advanceList = advancePBDeviceRepository.findAll();


//        if (((Collection<?>) deviceList).size() > 0) {
//            deviceList.forEach(device -> {
//                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
//                    if (device.getOsVersion().equalsIgnoreCase(Constants.SONIC)) {
//                        sonicDeviceService.updateSonicDeviceSystemProcessInfo(device);
//                        sonicDeviceService.updateSonicPacketBrokerInfo(device.getDeviceId());
//                        sonicDeviceService.updateSonicPacketBrokerPortChannelInfo(device.getDeviceId());
//                        sonicDeviceService.updateAdminUserDetail(device.getDeviceId());
//                        sonicDeviceService.updateSNMPCommunity(device.getDeviceId());
//                        sonicDeviceService.updateSonicSNMPTrapInfo(device.getDeviceId());
//                        sonicDeviceService.updateSonicRoute(device.getDeviceId());
//                        sonicDeviceService.updateSonicImageInfo(device.getDeviceId());
//                    }
//                }
//            });
//        }
//        if (((Collection<?>) advanceList).size() > 0) {
//            advanceList.forEach(device -> {
//                if (device.getDeviceId() != null) {
//                    if (device.getOsVersion().equalsIgnoreCase(Constants.OCTEONTX)) {
//                        advancePacketBrokerService.updateDeviceStatus(device.getDeviceId());
//                    }
//                }
//            });
//        }



        if (((Collection<?>) advanceList).size() > 0) {
            advanceList.forEach(device -> {

                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
                    if (device.getOsVersion().equalsIgnoreCase(Constants.OCTEONTX)) {

                        advancePacketBrokerService.updateSystem(device.getDeviceId());
                        advancePacketBrokerService.updateInterfaces(device.getDeviceId());

                        advancePacketBrokerService.updateNetflow(device.getDeviceId());
                        advancePacketBrokerService.updateFlowRegex(device.getDeviceId());
                        advancePacketBrokerService.updateSflow(device.getDeviceId());
                        advancePacketBrokerService.updateElag(device.getDeviceId());
                        advancePacketBrokerService.updateTcpReass(device.getDeviceId());
                        advancePacketBrokerService.updateHttp(device.getDeviceId());
                        advancePacketBrokerService.updateGtpv2(device.getDeviceId());
                        advancePacketBrokerService.updateSip(device.getDeviceId());
                        advancePacketBrokerService.updateIpReass(device.getDeviceId());
                        //advancePacketBrokerService.updateTcpipStack(device.getDeviceId());
                        advancePacketBrokerService.updateSysDebug(device.getDeviceId());
                        advancePacketBrokerService.updateGre(device.getDeviceId());
                        advancePacketBrokerService.updateLicense(device.getDeviceId());
                        advancePacketBrokerService.updateIngressGroup(device.getDeviceId());
                        advancePacketBrokerService.updateAcl(device.getDeviceId());
                        advancePacketBrokerService.updateSnmp(device.getDeviceId());
                        //advancePacketBrokerService.updateTcpEncap(device.getDeviceId());
                        advancePacketBrokerService.updateActions(device.getDeviceId());
                        advancePacketBrokerService.updateHwDpdk(device.getDeviceId());
                        //advancePacketBrokerService.updateDns(device.getDeviceId());
                        advancePacketBrokerService.updateRule2Action(device.getDeviceId());
                        advancePacketBrokerService.updateSfTm(device.getDeviceId());
                        advancePacketBrokerService.updateFlow(device.getDeviceId());
                        advancePacketBrokerService.updateSyslog(device.getDeviceId());
                        advancePacketBrokerService.updateLldp(device.getDeviceId());
                    }
                }
            });
        }
    }
}