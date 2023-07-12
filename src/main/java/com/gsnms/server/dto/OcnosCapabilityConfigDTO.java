package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosCapabilityConfigDTO {

    private String disableCspf;

    private String enableVrfLite;

    private String disableOpaqueLsa;

    private String disableTrafficEngineering;

    private String disableGracefulRestart;

    private String linkLocalSignaling;

    public static OcnosCapabilityConfigDTO getOcnosCapabilityConfigDTO(OspfRequestDTO ospfDTO) {
        OcnosCapabilityConfigDTO ocnosCapabilityConfigDTO = new OcnosCapabilityConfigDTO();
        ocnosCapabilityConfigDTO.setDisableCspf(ospfDTO.getDisableCspf() != null ? ospfDTO.getDisableCspf() : null);
        ocnosCapabilityConfigDTO.setEnableVrfLite(ospfDTO.getEnableVrfLite() != null ? ospfDTO.getEnableVrfLite() : null);
        ocnosCapabilityConfigDTO.setDisableOpaqueLsa(ospfDTO.getDisableOpaqueLsa() != null ? ospfDTO.getDisableOpaqueLsa() : null);
        ocnosCapabilityConfigDTO.setDisableTrafficEngineering(ospfDTO.getDisableTrafficEngineering() != null ? ospfDTO.getDisableTrafficEngineering() : null);
        ocnosCapabilityConfigDTO.setDisableGracefulRestart(ospfDTO.getDisableGracefulRestart() != null ? ospfDTO.getDisableGracefulRestart() : null);
        ocnosCapabilityConfigDTO.setLinkLocalSignaling(ospfDTO.getLinkLocalSignaling() != null ? ospfDTO.getLinkLocalSignaling() : null);
        return ocnosCapabilityConfigDTO;
    }
}
