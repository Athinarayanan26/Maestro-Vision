package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpLabelManagementDTO {

    private String controlMode;

    private String retentionMode;

    private String advertisementMode;

    public static OcnosLdpLabelManagementDTO getLdpLabelManagementDTOObj(LdpInstanceDTO ldpInstanceDTO) {
        OcnosLdpLabelManagementDTO ocnosLdpLabelManagementDTO = new OcnosLdpLabelManagementDTO();
        ocnosLdpLabelManagementDTO.setControlMode(ldpInstanceDTO.getControlMode());
        ocnosLdpLabelManagementDTO.setRetentionMode(ldpInstanceDTO.getRetentionMode());
        ocnosLdpLabelManagementDTO.setAdvertisementMode(ldpInstanceDTO.getAdvertisementMode());
        return ocnosLdpLabelManagementDTO;
    }
}
