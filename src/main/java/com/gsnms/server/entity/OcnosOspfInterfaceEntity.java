package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "ocnos_ospf_interface")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosOspfInterfaceEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String name;

    private OcnosInterfaceConfigDTO config;

    private OcnosInterfaceTimersDTO timersDTO;

    private OcnosInterfaceAuthenticationDTO authentication;

    public static OcnosOspfInterfaceEntity getOcnosInstanceEntityObj(Optional<OcnosOspfInterfaceEntity> ocnosInterfaceEntityOptional, OspfInterfaceRequestDTO ospfDTO) {
        OcnosOspfInterfaceEntity ocnosInterfaceEntity = new OcnosOspfInterfaceEntity();
        if (ocnosInterfaceEntityOptional.isPresent()) {
            ocnosInterfaceEntity = ocnosInterfaceEntityOptional.get();
        }
        ocnosInterfaceEntity.setDeviceId(ospfDTO.getDeviceId());
        ocnosInterfaceEntity.setName(ospfDTO.getName());
        ocnosInterfaceEntity.setConfig(OcnosInterfaceConfigDTO.getOcnosInterfaceConfigDTOObj(ospfDTO));
        ocnosInterfaceEntity.setTimersDTO(OcnosInterfaceTimersDTO.getOcnosInterfaceTimerDTOObj(ospfDTO));
        ocnosInterfaceEntity.setAuthentication(OcnosInterfaceAuthenticationDTO.getOcnosInterfaceAuthenticationDTOObj(ospfDTO));
        return ocnosInterfaceEntity;
    }
}
