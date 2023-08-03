package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.ISISInstanceDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "ocnos_isis_interface")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosISISInstanceEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String instance;

    private String vrfName;

    public static OcnosISISInstanceEntity getOcnosISISInstanceEntityObj(Optional<OcnosISISInstanceEntity> ocnosISISInterfaceEntityOptional, ISISInstanceDTO instanceDTO) {
        OcnosISISInstanceEntity ocnosISISInterfaceEntity = new OcnosISISInstanceEntity();
        if (ocnosISISInterfaceEntityOptional.isPresent()) {
            ocnosISISInterfaceEntity = ocnosISISInterfaceEntityOptional.get();
        }
        ocnosISISInterfaceEntity.setDeviceId(instanceDTO.getDeviceId());
        ocnosISISInterfaceEntity.setInstance(instanceDTO.getInstance());
        ocnosISISInterfaceEntity.setVrfName(instanceDTO.getVrfName());
        return ocnosISISInterfaceEntity;
    }
}
