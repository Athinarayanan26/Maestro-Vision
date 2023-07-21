package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpInterfaceLabelManagementDTO {

    private String interfaceAdvertisementMode;

    private String interfaceRetentionMode;

    public static OcnosLdpInterfaceLabelManagementDTO getOcnosLdpInterfaceLabelManagementDTOObj(LdpInterfaceDTO ldpInterfaceDTO) {
        OcnosLdpInterfaceLabelManagementDTO ocnosLdpInterfaceLabelManagementDTO = new OcnosLdpInterfaceLabelManagementDTO();
        ocnosLdpInterfaceLabelManagementDTO.setInterfaceAdvertisementMode(ldpInterfaceDTO.getInterfaceAdvertisementMode() != null ? ldpInterfaceDTO.getInterfaceAdvertisementMode() : null);
        ocnosLdpInterfaceLabelManagementDTO.setInterfaceRetentionMode(ldpInterfaceDTO.getInterfaceRetentionMode() != null ? ldpInterfaceDTO.getInterfaceRetentionMode() : null);
        return ocnosLdpInterfaceLabelManagementDTO;
    }
}
