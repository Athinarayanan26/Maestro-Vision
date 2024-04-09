package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicSystemVersionDTO {

    private String productName;

    private String partNumber;

    private String serialNumber;

    private String baseMacAddress;

    private String manufactureDate;

    private String labelRevision;

    private String platformName;

    private String onieVersion;

    private String macAddresses;

    private String manufacturer;

    private String manufactureCountry;

    private String vendorName;

    private String diagVersion;

    private String crc32;

    private String buildVersion;

    private String uptime;
}
