package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemInfoDTO {

    @JsonProperty("manufacture-date")
    private String manufactureDate;

    @JsonProperty("country-code")
    private String countryCode;

    @JsonProperty("mac-range")
    private String macRange;

    @JsonProperty("serial-number")
    private String serialNumber;

    @JsonProperty("platform-name")
    private String platformName;

    private String mac;

    @JsonProperty("diag-version")
    private String diagVersion;

    private String manufacturer;

    @JsonProperty("onie-version")
    private String onieVersion;

    private String vendor;

    @JsonProperty("product-name")
    private String productName;

    @JsonProperty("label-revision")
    private String labelRevision;
}
