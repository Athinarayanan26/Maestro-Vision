package com.gsnms.scheduler.dto;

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

    public SonicSystemVersionDTO(JSONObject versionObj, String buildVersion) {
        this.productName = versionObj.has("product_name") ? versionObj.getString("product_name") : "";
        this.partNumber = versionObj.has("part_number") ? versionObj.getString("part_number") : "";
        this.serialNumber = versionObj.has("serial_number") ? versionObj.getString("serial_number") : "";
        this.baseMacAddress = versionObj.has("base_mac_address") ? versionObj.getString("base_mac_address") : "";
        this.manufactureDate = versionObj.has("manufacture_date") ? versionObj.getString("manufacture_date") : "";
        this.labelRevision = versionObj.has("label_revision") ? versionObj.getString("label_revision") : "";
        this.platformName = versionObj.has("platform_name") ? versionObj.getString("platform_name") : "";
        this.onieVersion = versionObj.has("onie_version") ? versionObj.getString("onie_version") : "";
        this.macAddresses = versionObj.has("mac_addresses") ? versionObj.getString("mac_addresses") : "";
        this.manufacturer = versionObj.has("manufacturer") ? versionObj.getString("manufacturer") : "";
        this.manufactureCountry = versionObj.has("manufacture_country") ? versionObj.getString("manufacture_country") : "";
        this.vendorName = versionObj.has("vendor_name") ? versionObj.getString("vendor_name") : "Unknown";
        this.diagVersion = versionObj.has("diag_version") ? versionObj.getString("diag_version") : "";
        this.crc32 = versionObj.has("crc-32") ? versionObj.getString("crc-32") : "";
        this.buildVersion = buildVersion;
    }
}
