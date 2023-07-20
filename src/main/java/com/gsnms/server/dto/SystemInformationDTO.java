package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemInformationDTO {

    private String productName;

    private String partNumber;

    private String serialNumber;

    private String mac;

    private String manufactureDate;

    private String labelRevision;

    private String platformName;

    private String onieVersion;

    private Integer macRange;

    private String manufacturer;

    private String countryCode;

    private String sysVendor;

    private String diagVersion;

    private String upTime;

    private String softwareVersion;


    public SystemInformationDTO(List<SystemListDTO> sysList) {
        if (sysList.size() > 0) {
            SystemListDTO systemListDTO = sysList.get(0);
            this.productName = systemListDTO.getOnie_info().getProductName();
            this.partNumber = systemListDTO.getOnie_info().getPartNumber();
            this.serialNumber = systemListDTO.getOnie_info().getSerialNumber();
            this.mac = systemListDTO.getOnie_info().getMac();
            this.manufactureDate = systemListDTO.getOnie_info().getManufactureDate();
            this.labelRevision = systemListDTO.getOnie_info().getLabelRevision();
            this.platformName = systemListDTO.getOnie_info().getPlatformName();
            this.onieVersion = systemListDTO.getOnie_info().getOnieVersion();
            this.macRange = systemListDTO.getOnie_info().getMacRange();
            this.manufacturer = systemListDTO.getOnie_info().getManufacturer();
            this.countryCode = systemListDTO.getOnie_info().getCountryCode();
            this.sysVendor = systemListDTO.getOnie_info().getSysVendor();
            this.diagVersion = systemListDTO.getOnie_info().getDiagVersion();
            this.upTime = systemListDTO.getOnie_info().getUpTime();
            this.softwareVersion = systemListDTO.getOnie_info().getSoftwareVersion();
        }
    }
}
