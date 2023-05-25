package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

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

    public SystemInfoDTO(JSONObject jsonObject) {
        this.manufactureDate = jsonObject.getString("manufacture-date");
        this.countryCode = jsonObject.getString("country-code");
        this.macRange = jsonObject.get("mac-range").toString();
        this.serialNumber = jsonObject.getString("serial-number");
        this.platformName = jsonObject.getString("platform-name");
        this.mac = jsonObject.getString("mac");
        this.diagVersion = jsonObject.getString("diag-version");
        this.manufacturer = jsonObject.getString("manufacturer");
        this.onieVersion = jsonObject.getString("onie-version");
        this.vendor = jsonObject.getString("vendor");
        this.productName = jsonObject.getString("product-name");
        this.labelRevision = jsonObject.getString("label-revision");
    }
}
