package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SysListDTO {

    @JsonProperty("product-name")
    private String productName;

    @JsonProperty("part-number")
    private String partNumber;

    @JsonProperty("serial-number")
    private String serialNumber;

    @JsonProperty("mac")
    private String mac;

    @JsonProperty("manufacture-date")
    private String manufactureDate;

    @JsonProperty("label-revision")
    private String labelRevision;

    @JsonProperty("platform-name")
    private String platformName;

    @JsonProperty("onie-version")
    private String onieVersion;

    @JsonProperty("mac-range")
    private String macRange;

    @JsonProperty("manufacturer")
    private String manufacturer;

    @JsonProperty("country-code")
    private String countryCode;

    @JsonProperty("vendor")
    private String sysVendor;

    @JsonProperty("diag-version")
    private String diagVersion;

}
