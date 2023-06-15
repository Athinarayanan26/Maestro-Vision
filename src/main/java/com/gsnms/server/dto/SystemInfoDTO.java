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

    public SystemInfoDTO(List<SystemProcessDTO> systemInfo) {
        systemInfo.get(0).sysList.forEach(systemProcessDTO -> {
            this.manufactureDate = systemProcessDTO.getOnieInfo().getManufactureDate();
            this.countryCode = systemProcessDTO.getOnieInfo().getCountryCode();
            this.macRange = String.valueOf(systemProcessDTO.getOnieInfo().getMacRange());
            this.serialNumber =  systemProcessDTO.getOnieInfo().getSerialNumber();
            this.platformName = systemProcessDTO.getOnieInfo().getPlatformName();
            this.mac = systemProcessDTO.getOnieInfo().getMac();
            this.diagVersion = systemProcessDTO.getOnieInfo().getDiagVersion();
            this.manufacturer = systemProcessDTO.getOnieInfo().getManufacturer();
            this.onieVersion = systemProcessDTO.getOnieInfo().getOnieVersion();
            this.vendor = systemProcessDTO.getOnieInfo().getSysVendor();
            this.productName = systemProcessDTO.getOnieInfo().getProductName();
            this.labelRevision = systemProcessDTO.getOnieInfo().getLabelRevision();
        });

    }
}
