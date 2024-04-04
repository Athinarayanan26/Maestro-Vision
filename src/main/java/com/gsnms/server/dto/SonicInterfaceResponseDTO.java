package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicInterfaceResponseDTO {

    private String adminStatus;

    private String alias;

    private String index;

    private String lanes;

    private String speed;

    private String description;

    private String operationStatus;

    private String mtu;

    private String mode;

    private String name;

    private String sourcePortLabel;

    private String breakoutMode;

    private String supportedSpeeds;

    private CounterDTO counters;

    private Boolean isLicensed;

}