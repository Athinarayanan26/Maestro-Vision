package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ISISInterfaceDTO {

    private String deviceId;

    private String interfaceName;

    private String authentication;

    private String bfd;

    private String circuitType;

    private String csnpInterval;

    private String fastReroute;

    private String hello;

    private String helloInterval;

    private String helloMultiplier;

    private String lspInterval;

    private String meshGroup;

    private String metric;

    private String network;

    private String password;

    private String priority;

    private String restartHelloInterval;

    private String retransmitInterval;

    private String tag;

    private String teMetric;

    private String wideMetric;

    private String ipv4InstanceTag;

    private String level;
}
