package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosInterfaceAuthenticationDTO {

    private String authenticationType;

    private String key;

    private OcnosInterfaceMessageDigestDTO messageDigest;

    public static OcnosInterfaceAuthenticationDTO getOcnosInterfaceAuthenticationDTOObj(OspfInterfaceRequestDTO ospfDTO) {
        OcnosInterfaceAuthenticationDTO ocnosInterfaceAuthenticationDTO = new OcnosInterfaceAuthenticationDTO();
        ocnosInterfaceAuthenticationDTO.setAuthenticationType(ospfDTO.getAuthenticationType() != null ? ospfDTO.getAuthenticationType() : null);
        ocnosInterfaceAuthenticationDTO.setKey(ospfDTO.getKey() != null ? ospfDTO.getKey() : null);
        ocnosInterfaceAuthenticationDTO.setMessageDigest(OcnosInterfaceMessageDigestDTO.getOcnosInterfaceMessageDigestDTOObj(ospfDTO));
        return ocnosInterfaceAuthenticationDTO;
    }
}
