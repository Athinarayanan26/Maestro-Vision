package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceIfRequestDTO {

    private String name;

    private Boolean adminStatus;

    private String mtu;

    private String interfaceType;

    private Boolean autoNegotiate;

    private String speed;

    private String alias;

    private String fec;

    private Boolean isPIU;

    private String osVersion;

    private String deviceId;

    private String description;

    private List<String> ipv4Address;

    private List<String> ipv6Address;

    private String berPeriod;

    private String ch1Frequency;

    private String netifyLoopbackType;

    private String modulationFormat;

    private String outputPower;

    private String prbsType;

    private Boolean pulseShaping;

    private Boolean txDisable;

    private String txLaserFrequency;

    private String signalRate;

    private String fecType;

    private String loopback;

    private Boolean isInterface;

    private List<HostIfRequestDTO> hostIfRequestList;

    private Integer filterBy;

    private Integer lagValue;

    private String breakoutMode;

    private Boolean isLdp;

    private Boolean isLagRemoved;

}
