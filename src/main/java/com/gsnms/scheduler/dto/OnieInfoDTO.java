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
        JSONObject object = systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info");
        this.productName =  object.getString("product-name");
        this.sysVendor= object.getString("vendor");
        this.partNumber= object.getString("part-number");
        this.serialNumber= object.getString("serial-number");
        this.mac= object.getString("mac");
        this.manufactureDate= object.getString("manufacture-date");
        this.labelRevision= object.getString("label-revision");
        this.platformName= object.getString("platform-name");
        this.onieVersion= object.getString("onie-version");
        this.macRange= Integer.valueOf(object.get("mac-range").toString());
        this.manufacturer= object.getString("manufacturer");
        this.countryCode= object.getString("country-code");
        this.diagVersion= object.getString("diag-version");

    }
}
