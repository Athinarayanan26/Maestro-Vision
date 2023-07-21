package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LdpInterfaceDTO {

    private String deviceId;

    private String name;

    private String enableLdpIpv4;

    private String enableLdpIpv6;

    private String multicastHelloDisable;

    private String maximumPduLength;

    private String ldpIgpSyncDelayInterval;

    private String helloInterval;

    private String helloHoldtime;

    private String keepaliveTimeout;

    private String keepaliveInterval;
    
    private String interfaceAdvertisementMode;

    private String interfaceRetentionMode;
}
