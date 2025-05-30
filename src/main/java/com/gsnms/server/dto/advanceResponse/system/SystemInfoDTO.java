package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemInfoDTO {
    @JsonProperty(value = "Device Version")
    private String device_version;

    @JsonProperty(value = "Label Revision")
    private String label_revision;

    @JsonProperty(value = "Service Tag")
    private String service_tag;

    @JsonProperty(value = "Device Type")
    private String device_type;

    @JsonProperty(value = "Platform")
    private String platform;

    @JsonProperty(value = "Manufacturer")
    private String manufacturer;

    @JsonProperty(value = "System Mode")
    private String system_mode;

    @JsonProperty(value = "Board 2 Version")
    private String board_2_version;

    @JsonProperty(value = "Manufacture Date")
    private String manufacture_date;

    @JsonProperty(value = "Main Board Version")
    private String main_board_version;

    @JsonProperty(value = "CPU Type")
    private String cpu_type;

    @JsonProperty(value = "Diag Version")
    private String diag_version;

    @JsonProperty(value = "Platform Name")
    private String platform_name;

    @JsonProperty(value = "Release Version")
    private String release_version;

    @JsonProperty(value = "Base MAC Address")
    private String base_mac_address;

    @JsonProperty(value = "MAC Addresses")
    private String mac_addresses;

    @JsonProperty(value = "Vendor Name")
    private String vendor_name;

    @JsonProperty(value = "Serial Number")
    private String serial_number;

    @JsonProperty(value = "SF Version")
    private String sf_version;

    @JsonProperty(value = "Product Name")
    private String product_name;

    @JsonProperty(value = "Country Code")
    private String country_code;

    @JsonProperty(value = "Switch Vendor")
    private String switch_vendor;

    @JsonProperty(value = "Part Number")
    private String part_number;

    @JsonProperty(value = "ONIE Version")
    private String onie_version;

    @JsonProperty(value = "Host Name")
    private String host_name;

    public SystemInfoDTO(Map<String, Object> systemMap) {
        this.base_mac_address = systemMap.containsKey("base_mac_address") ? (String) systemMap.get("base_mac_address") : "null";
        this.device_version = systemMap.containsKey("device_version") ? (String) systemMap.get("device_version") : "null";
        this.label_revision = systemMap.containsKey("label_revision") ? (String) systemMap.get("label_revision") : "null";
        this.service_tag = systemMap.containsKey("service_tag") ? (String) systemMap.get("service_tag") : "null";
        this.device_type = systemMap.containsKey("device_type") ? (String) systemMap.get("device_type") : "null";
        this.platform = systemMap.containsKey("platform") ? (String) systemMap.get("platform") : "null";
        // Replace 'asterfusion' with ECIN
        this.manufacturer = "ECIN";//systemMap.containsKey("manufacturer") ? (String) systemMap.get("manufacturer") : "null";
        this.system_mode = systemMap.containsKey("system_mode") ? (String) systemMap.get("system_mode") : "null";
        this.board_2_version = systemMap.containsKey("board_2_version") ? (String) systemMap.get("board_2_version") : "null";
        this.manufacture_date = systemMap.containsKey("manufacture_date") ? (String) systemMap.get("manufacture_date") : "null";
        this.main_board_version = systemMap.containsKey("main_board_version") ? (String) systemMap.get("main_board_version") : "null";
        this.cpu_type = systemMap.containsKey("cpu_type") ? (String) systemMap.get("cpu_type") : "null";
        this.diag_version = systemMap.containsKey("diag_version") ? (String) systemMap.get("diag_version") : "null";

        String original = systemMap.containsKey("platform_name") ? (String) systemMap.get("platform_name") : "null";
        this.platform_name = original.replace("asterfusion", "ECIN");

        this.release_version = systemMap.containsKey("release_version") ? (String) systemMap.get("release_version") : "null";
        this.base_mac_address = systemMap.containsKey("base_mac_address") ? (String) systemMap.get("base_mac_address") : "null";
        this.mac_addresses = systemMap.containsKey("mac_addresses") ? (String) systemMap.get("mac_addresses") : "null";
        this.vendor_name = "ECIN";//systemMap.containsKey("vendor_name") ? (String) systemMap.get("vendor_name") : "null";
        this.serial_number = systemMap.containsKey("serial_number") ? (String) systemMap.get("serial_number") : "null";
        this.sf_version = systemMap.containsKey("sf_version") ? (String) systemMap.get("sf_version") : "null";
        this.product_name = systemMap.containsKey("product_name") ? (String) systemMap.get("product_name") : "null";
        this.country_code = systemMap.containsKey("country_code") ? (String) systemMap.get("country_code") : "null";
        this.switch_vendor = systemMap.containsKey("switch_vendor") ? (String) systemMap.get("switch_vendor") : "null";
        this.part_number = systemMap.containsKey("part_number") ? (String) systemMap.get("part_number") : "null";
        this.onie_version = systemMap.containsKey("onie_version") ? (String) systemMap.get("onie_version") : "null";
        this.host_name = systemMap.containsKey("host_name") ? (String) systemMap.get("host_name") : "null";

    }
}
