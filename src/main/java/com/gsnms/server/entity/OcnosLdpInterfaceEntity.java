package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "ocnos_ldp_interface")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpInterfaceEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String name;

    private OcnosLdpInterfaceConfigDTO config;

    private OcnosLdpInterfaceHelloTimersDTO helloTimers;

    private OcnosLdpInterfaceSessionTimersDTO sessionTimers;

    private OcnosLdpInterfaceLabelManagementDTO labelManagement;

    public static OcnosLdpInterfaceEntity getOcnosLdpInterfaceEntityObj(Optional<OcnosLdpInterfaceEntity> ocnosLdpInterfaceEntityOptional, LdpInterfaceDTO ldpInterfaceDTO) {
        OcnosLdpInterfaceEntity ocnosLdpInterfaceEntity = new OcnosLdpInterfaceEntity();
        if (ocnosLdpInterfaceEntityOptional.isPresent()) {
            ocnosLdpInterfaceEntity = ocnosLdpInterfaceEntityOptional.get();
        }
        ocnosLdpInterfaceEntity.setDeviceId(ldpInterfaceDTO.getDeviceId());
        ocnosLdpInterfaceEntity.setName(ldpInterfaceDTO.getName());
        ocnosLdpInterfaceEntity.setConfig(OcnosLdpInterfaceConfigDTO.getOcnosLdpInterfaceConfigDTOObj(ldpInterfaceDTO));
        ocnosLdpInterfaceEntity.setHelloTimers(OcnosLdpInterfaceHelloTimersDTO.getOcnosLdpInterfaceHelloTimersDTOObj(ldpInterfaceDTO));
        ocnosLdpInterfaceEntity.setSessionTimers(OcnosLdpInterfaceSessionTimersDTO.getOcnosLdpInterfaceSessionTimersDTOObj(ldpInterfaceDTO));
        ocnosLdpInterfaceEntity.setLabelManagement(OcnosLdpInterfaceLabelManagementDTO.getOcnosLdpInterfaceLabelManagementDTOObj(ldpInterfaceDTO));
        return ocnosLdpInterfaceEntity;
    }
}
