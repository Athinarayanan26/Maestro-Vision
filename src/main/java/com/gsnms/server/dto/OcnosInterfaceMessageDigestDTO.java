package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosInterfaceMessageDigestDTO {

    private String messageDigestId;

    private String messageDigestEncryptionType;

    private String messageDigestKey;

    public static OcnosInterfaceMessageDigestDTO getOcnosInterfaceMessageDigestDTOObj(OspfInterfaceRequestDTO ospfDTO) {
        OcnosInterfaceMessageDigestDTO ocnosInterfaceMessageDigestDTO = new OcnosInterfaceMessageDigestDTO();
        ocnosInterfaceMessageDigestDTO.setMessageDigestId(ospfDTO.getMessageDigestId() != null ? ospfDTO.getMessageDigestId() : null);
        ocnosInterfaceMessageDigestDTO.setMessageDigestEncryptionType(ospfDTO.getMessageDigestEncryptionType() != null ? ospfDTO.getMessageDigestEncryptionType() : null);
        ocnosInterfaceMessageDigestDTO.setMessageDigestKey(ospfDTO.getMessageDigestKey() != null ? ospfDTO.getMessageDigestKey() : null);
        return ocnosInterfaceMessageDigestDTO;
    }
}
