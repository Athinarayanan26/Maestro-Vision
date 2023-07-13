package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosCapabilityDTO {

    private OcnosCapabilityConfigDTO config;

    public static OcnosCapabilityDTO getOcnosCapabilityDTO(OspfRequestDTO ospfDTO) {
        OcnosCapabilityDTO ocnosCapabilityDTO = new OcnosCapabilityDTO();
        ocnosCapabilityDTO.setConfig(OcnosCapabilityConfigDTO.getOcnosCapabilityConfigDTO(ospfDTO));
        return ocnosCapabilityDTO;
    }
}
