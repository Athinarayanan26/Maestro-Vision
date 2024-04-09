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

    private String uptime;

    public SonicSystemVersionDTO(JSONObject versionObj, String buildVersion, String uptime) {
        this.productName = versionObj.optString("product_name", "");
        this.partNumber = versionObj.optString("part_number", "");
        this.serialNumber = versionObj.optString("serial_number", "");
        this.baseMacAddress = versionObj.optString("base_mac_address", "");
        this.manufactureDate = versionObj.optString("manufacture_date", "");
        this.labelRevision = versionObj.optString("label_revision", "");
        this.platformName = versionObj.optString("platform_name", "");
        this.onieVersion = versionObj.optString("onie_version", "");
        this.macAddresses = versionObj.optString("mac_addresses", "");
        this.manufacturer = versionObj.optString("manufacturer", "");
        this.manufactureCountry = versionObj.optString("manufacture_country", "");
        this.vendorName = versionObj.optString("vendor_name", "Unknown");
        this.diagVersion = versionObj.optString("diag_version", "");
        this.crc32 = versionObj.optString("crc-32", "");
        this.uptime = uptime;
        this.buildVersion = buildVersion;
    }
}
