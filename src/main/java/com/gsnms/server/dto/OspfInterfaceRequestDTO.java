package com.gsnms.server.dto;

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

}
