package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OnieInfoDTO {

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
    private Integer macRange;

    @JsonProperty("manufacturer")
    private String manufacturer;

    @JsonProperty("country-code")
    private String countryCode;

    @JsonProperty("vendor")
    private String sysVendor;

    @JsonProperty("diag-version")
    private String diagVersion;

    public OnieInfoDTO(JSONObject systemInfos) {
        this.productName =  systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("product-name");
        this.sysVendor= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("vendor");
        this.partNumber= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("part-number");
        this.serialNumber= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("serial-number");
        this.mac= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("mac");
        this.manufactureDate= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("manufacture-date");
        this.labelRevision= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("label-revision");
        this.platformName= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("platform-name");
        this.onieVersion= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("onie-version");
        this.macRange= Integer.valueOf(systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").get("mac-range").toString());
        this.manufacturer= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("manufacturer");
        this.countryCode= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("country-code");
        this.diagVersion= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("diag-version");

    }
}
