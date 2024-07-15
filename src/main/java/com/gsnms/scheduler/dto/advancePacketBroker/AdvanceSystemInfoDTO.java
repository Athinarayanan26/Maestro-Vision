package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceSystemInfoDTO {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;
    private String baseMacAddress;
    private String boardVersion;
    private String cpuType;
    private String countryCode;
    private String deviceType;
    private String deviceVersion;
    private String diagVersion;
    private String hostName;
    private String labelRevision;
    private String macAddresses;
    private String mainBoardVersion;
    private String manufactureDate;
    private String manufacturer;
    private String onieVersion;
    private String partNumber;
    private String platform;
    private String platformName;
    private String productName;
    private String releaseVersion;
    private String serialNumber;
    private String serviceTag;
    private String sfVersion;
    private String switchVendor;
    private String systemMode;
    private String vendorName;

    public AdvanceSystemInfoDTO(JSONObject jsonObject) {
        this.deviceId = jsonObject.optString("deviceId", null);
        this.baseMacAddress = jsonObject.optString("base_mac_address", null);
        this.boardVersion = jsonObject.optString("board_2_version", null);
        this.cpuType = jsonObject.optString("cpu_type", null);
        this.countryCode = jsonObject.optString("country_code", null);
        this.deviceType = jsonObject.optString("device_type", null);
        this.deviceVersion = jsonObject.optString("device_version", null);
        this.diagVersion = jsonObject.optString("diag_version", null);
        this.hostName = jsonObject.optString("host_name", null);
        this.labelRevision = jsonObject.optString("label_revision", null);
        this.macAddresses = jsonObject.optString("mac_addresses", null);
        this.mainBoardVersion = jsonObject.optString("main_board_version", null);
        this.manufactureDate = jsonObject.optString("manufacture_date", null);
        this.manufacturer = jsonObject.optString("manufacturer", null);
        this.onieVersion = jsonObject.optString("onie_version", null);
        this.partNumber = jsonObject.optString("part_number", null);
        this.platform = jsonObject.optString("platform", null);
        this.platformName = jsonObject.optString("platform_name", null);
        this.productName = jsonObject.optString("product_name", null);
        this.releaseVersion = jsonObject.optString("release_version", null);
        this.serialNumber = jsonObject.optString("serial_number", null);
        this.serviceTag = jsonObject.optString("service_tag", null);
        this.sfVersion = jsonObject.optString("sf_version", null);
        this.switchVendor = jsonObject.optString("switch_vendor", null);
        this.systemMode = jsonObject.optString("system_mode", null);
        this.vendorName = jsonObject.optString("vendor_name", null);
    }

    }
