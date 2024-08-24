package com.gsnms.server.dto.advanceResponse.license;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class LicenseProductDTO {
    @JsonProperty(value = "Customer Name")
    private String customer_name;

    @JsonProperty(value = "License Generate Time")
    private String license_generate_time;

    @JsonProperty(value = "License Version")
    private String license_version;

    @JsonProperty(value = "Product Name")
    private String product_name;

    // Constructor to set default values
    public LicenseProductDTO(Map<String, Object> listObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.customer_name = listObj.containsKey("customer_name") ?advanceCommonUtils.convertToString(listObj.get("customer_name")) : "";
        this.license_generate_time = listObj.containsKey("license_generate_time") ?advanceCommonUtils.convertToString(listObj.get("license_generate_time")) : "";
        this.license_version = listObj.containsKey("license_version") ?advanceCommonUtils.convertToString(listObj.get("license_version")) : "";
        this.product_name = listObj.containsKey("product_name") ?advanceCommonUtils.convertToString(listObj.get("product_name")) : "";
    }



}
