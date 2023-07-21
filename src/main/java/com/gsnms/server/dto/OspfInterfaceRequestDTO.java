package com.gsnms.server.dto;

import com.gsnms.server.entity.OcnosOspfInterfaceEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OspfInterfaceRequestDTO {

    private String deviceId;

    private String name;

    private String cost;

    private String priority;

    private String mtuIgnore;

    private String networkType;

    private String disableAllOspf;

    private String trafficEngineeringMetric;

    private String mtu;

    private String enableFloodReduction;

    private String enableDemandCircuit;

    private String enableBfd;

    private String disableFastReroute;

    private String ldpIgpSyncEnable;

    private String holddownTimer;

    private String deadInterval;

    private String helloInterval;

    private String transmitDelay;

    private String retransmissionInterval;

    private String resyncTimeout;

    private String authenticationType;

    private String key;

    private String messageDigestId;

    private String messageDigestEncryptionType;

    private String messageDigestKey;

    public OspfInterfaceRequestDTO(OcnosOspfInterfaceEntity ocnosInterfaceEntity) {
        this.deviceId = ocnosInterfaceEntity.getDeviceId();
        this.name = ocnosInterfaceEntity.getName();
        this.cost = ocnosInterfaceEntity.getConfig().getCost();
        this.priority = ocnosInterfaceEntity.getConfig().getPriority();
        this.mtuIgnore = ocnosInterfaceEntity.getConfig().getMtuIgnore();
        this.networkType = ocnosInterfaceEntity.getConfig().getNetworkType();
        this.disableAllOspf = ocnosInterfaceEntity.getConfig().getDisableAllOspf();
        this.trafficEngineeringMetric = ocnosInterfaceEntity.getConfig().getTrafficEngineeringMetric();
        this.mtu = ocnosInterfaceEntity.getConfig().getMtu();
        this.enableFloodReduction = ocnosInterfaceEntity.getConfig().getEnableFloodReduction();
        this.enableDemandCircuit = ocnosInterfaceEntity.getConfig().getEnableDemandCircuit();
        this.enableBfd = ocnosInterfaceEntity.getConfig().getEnableBfd();
        this.disableFastReroute = ocnosInterfaceEntity.getConfig().getDisableFastReroute();
        this.ldpIgpSyncEnable = ocnosInterfaceEntity.getTimersDTO().getLdpIgpSyncEnable();
        this.holddownTimer = ocnosInterfaceEntity.getTimersDTO().getHolddownTimer();
        this.deadInterval = ocnosInterfaceEntity.getTimersDTO().getDeadInterval();
        this.helloInterval = ocnosInterfaceEntity.getTimersDTO().getHelloInterval();
        this.transmitDelay = ocnosInterfaceEntity.getTimersDTO().getTransmitDelay();
        this.retransmissionInterval = ocnosInterfaceEntity.getTimersDTO().getRetransmissionInterval();
        this.resyncTimeout = ocnosInterfaceEntity.getTimersDTO().getResyncTimeout();
        this.authenticationType = ocnosInterfaceEntity.getAuthentication().getAuthenticationType();
        this.key = ocnosInterfaceEntity.getAuthentication().getKey();
        this.messageDigestId = ocnosInterfaceEntity.getAuthentication().getMessageDigest().getMessageDigestId();
        this.messageDigestEncryptionType = ocnosInterfaceEntity.getAuthentication().getMessageDigest().getMessageDigestEncryptionType();
        this.messageDigestKey = ocnosInterfaceEntity.getAuthentication().getMessageDigest().getMessageDigestKey();
    }
}
