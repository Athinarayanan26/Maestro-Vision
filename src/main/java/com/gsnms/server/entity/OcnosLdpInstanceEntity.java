package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.List;
import java.util.Optional;

@Document(collection = "ocnos_ldp_global")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpInstanceEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private OcnosLdpGlobalDTO config;

    private OcnosLdpLabelManagementDTO labelManagement;

    private OcnosLdpTimersDTO timers;

    private OcnosLdpLabelRequestPolicyDTO labelRequestPolicy;

    private OcnosLdpLoopDetectionPolicyDTO loopDetectionPolicy;

    public static OcnosLdpInstanceEntity getOcnosLdpInstanceEntityObj(Optional<OcnosLdpInstanceEntity> ocnosLdpInstanceEntityOptional, LdpInstanceDTO ldpInstanceDTO) {
        OcnosLdpInstanceEntity ocnosLdpInstanceEntity = new OcnosLdpInstanceEntity();
        if (ocnosLdpInstanceEntityOptional.isPresent()) {
            ocnosLdpInstanceEntity = ocnosLdpInstanceEntityOptional.get();
        }
        ocnosLdpInstanceEntity.setDeviceId(ldpInstanceDTO.getDeviceId());
        ocnosLdpInstanceEntity.setConfig(OcnosLdpGlobalDTO.getLdpGlobalDTOObj(ldpInstanceDTO));
        ocnosLdpInstanceEntity.setLabelManagement(OcnosLdpLabelManagementDTO.getLdpLabelManagementDTOObj(ldpInstanceDTO));
        ocnosLdpInstanceEntity.setTimers(OcnosLdpTimersDTO.getLdpTimersDTOObj(ldpInstanceDTO));
        ocnosLdpInstanceEntity.setLabelRequestPolicy(OcnosLdpLabelRequestPolicyDTO.getLabelRequestPolicyDTOObj(ldpInstanceDTO));
        ocnosLdpInstanceEntity.setLoopDetectionPolicy(OcnosLdpLoopDetectionPolicyDTO.getLoopDetectionPolicyDTOObj(ldpInstanceDTO));
        return ocnosLdpInstanceEntity;
    }
}
