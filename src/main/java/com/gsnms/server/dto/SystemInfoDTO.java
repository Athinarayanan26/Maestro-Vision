package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemInfoDTO {

    private String manufactureDate;

    private String countryCode;

    private String macRange;

    private String serialNumber;

    private String platformName;

    private String mac;

    private String diagVersion;

    private String manufacturer;

    private String onieVersion;

    private String vendor;

    private String productName;

    private String labelRevision;

    public SystemInfoDTO(SystemProcessDTO systemInfo) {
        if (systemInfo.getSysList() != null) {
            systemInfo.sysList.forEach(systemProcessDTO -> {
                this.manufactureDate = systemProcessDTO.getOnie_info().getManufactureDate();
                this.countryCode = systemProcessDTO.getOnie_info().getCountryCode();
                this.macRange = String.valueOf(systemProcessDTO.getOnie_info().getMacRange());
                this.serialNumber =  systemProcessDTO.getOnie_info().getSerialNumber();
                this.platformName = systemProcessDTO.getOnie_info().getPlatformName();
                this.mac = systemProcessDTO.getOnie_info().getMac();
                this.diagVersion = systemProcessDTO.getOnie_info().getDiagVersion();
                this.manufacturer = systemProcessDTO.getOnie_info().getManufacturer();
                this.onieVersion = systemProcessDTO.getOnie_info().getOnieVersion();
                this.vendor = systemProcessDTO.getOnie_info().getSysVendor();
                this.productName = systemProcessDTO.getOnie_info().getProductName();
                this.labelRevision = systemProcessDTO.getOnie_info().getLabelRevision();
            });
        }
    }
}
