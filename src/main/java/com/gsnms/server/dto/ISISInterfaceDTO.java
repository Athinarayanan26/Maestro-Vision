package com.gsnms.server.dto;

import com.gsnms.server.entity.OcnosISISInterfaceEntity;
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

    public ISISInterfaceDTO(OcnosISISInterfaceEntity ocnosISISInterface) {
        this.deviceId = ocnosISISInterface.getDeviceId();
        this.interfaceName = ocnosISISInterface.getInterfaceName();
        this.authentication = ocnosISISInterface.getAuthentication();
        this.bfd = ocnosISISInterface.getBfd();
        this.circuitType = ocnosISISInterface.getCircuitType();
        this.csnpInterval = ocnosISISInterface.getCsnpInterval();
        this.fastReroute = ocnosISISInterface.getFastReroute();
        this.hello = ocnosISISInterface.getHello();
        this.helloInterval = ocnosISISInterface.getHelloInterval();
        this.helloMultiplier = ocnosISISInterface.getHelloMultiplier();
        this.lspInterval = ocnosISISInterface.getLspInterval();
        this.meshGroup = ocnosISISInterface.getMeshGroup();
        this.metric = ocnosISISInterface.getMetric();
        this.network = ocnosISISInterface.getNetwork();
        this.password = ocnosISISInterface.getPassword();
        this.priority = ocnosISISInterface.getPriority();
        this.restartHelloInterval = ocnosISISInterface.getRestartHelloInterval();
        this.retransmitInterval = ocnosISISInterface.getRetransmitInterval();
        this.tag = ocnosISISInterface.getTag();
        this.teMetric = ocnosISISInterface.getTeMetric();
        this.wideMetric = ocnosISISInterface.getWideMetric();
        this.ipv4InstanceTag = ocnosISISInterface.getIpv4InstanceTag();
        this.level = ocnosISISInterface.getLevel();
    }
}
