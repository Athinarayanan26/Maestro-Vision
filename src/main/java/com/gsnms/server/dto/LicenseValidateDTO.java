package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LicenseValidateDTO {

    private String message;

    private Integer errorCode;

    private Boolean isLicensed;

}