package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.OcnosL2VPNServiceTemplateDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "service_template")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class ServiceTemplateEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String name;

    private String deviceId;

    private Boolean isAll;

    private Boolean isUntagged;

    private Boolean isOuterVlan;

    private Boolean isOuterInnerVlan;

    private String outerVlanRange;

    private String outerVlanId;

    private String innerVlanId;

    public static ServiceTemplateEntity getOcnosL2VPNServiceTemplateObj(Optional<ServiceTemplateEntity> serviceTemplateEntityOptional, OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO) {
        ServiceTemplateEntity serviceTemplateEntity = serviceTemplateEntityOptional.isPresent() ? serviceTemplateEntityOptional.get() : new ServiceTemplateEntity();
        serviceTemplateEntity.setName(ocnosL2VPNServiceTemplateDTO.getName());
        serviceTemplateEntity.setDeviceId(ocnosL2VPNServiceTemplateDTO.getDeviceId());
        serviceTemplateEntity.setIsAll(ocnosL2VPNServiceTemplateDTO.getIsAll());
        serviceTemplateEntity.setIsUntagged(ocnosL2VPNServiceTemplateDTO.getIsUntagged());
        serviceTemplateEntity.setIsOuterVlan(ocnosL2VPNServiceTemplateDTO.getIsOuterVlan());
        serviceTemplateEntity.setIsOuterInnerVlan(ocnosL2VPNServiceTemplateDTO.getIsOuterInnerVlan());
        serviceTemplateEntity.setOuterVlanRange(ocnosL2VPNServiceTemplateDTO.getOuterVlanRange());
        serviceTemplateEntity.setOuterVlanId(ocnosL2VPNServiceTemplateDTO.getOuterVlanId());
        serviceTemplateEntity.setInnerVlanId(ocnosL2VPNServiceTemplateDTO.getInnerVlanId());
        return serviceTemplateEntity;
    }
}
