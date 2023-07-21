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

    private OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO;

    public static ServiceTemplateEntity getOcnosL2VPNServiceTemplateObj(Optional<ServiceTemplateEntity> serviceTemplateEntityOptional, OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO) {
        ServiceTemplateEntity serviceTemplateEntity = serviceTemplateEntityOptional.isPresent() ? serviceTemplateEntityOptional.get() : new ServiceTemplateEntity();
        serviceTemplateEntity.setName(ocnosL2VPNServiceTemplateDTO.getName());
        serviceTemplateEntity.setDeviceId(ocnosL2VPNServiceTemplateDTO.getDeviceId());
        serviceTemplateEntity.setOcnosL2VPNServiceTemplateDTO(ocnosL2VPNServiceTemplateDTO);
        return serviceTemplateEntity;
    }
}
