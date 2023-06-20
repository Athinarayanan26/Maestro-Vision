package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OnieInfoDTO {

    private String productName;

    private String partNumber;

    private String serialNumber;

    private String mac;

    private String manufactureDate;

    private String labelRevision;

    private String platformName;

    private String onieVersion;

    private Integer macRange;

    private String manufacturer;

    private String countryCode;

    private String sysVendor;

    private String diagVersion;

    private String upTime;

    private String softwareVersion;
}
