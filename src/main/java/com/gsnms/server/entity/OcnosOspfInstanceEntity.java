package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.OcnosCapabilityDTO;
import com.gsnms.server.dto.OspfInstanceRequestDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "ocnos_ospf_instance")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosOspfInstanceEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String ospfId;

    private String vrfName;

    private String routerId;

    private String floodReduction;

    private String rfc1583Compatibility;

    private String databaseSummary;

    private String bfdEnableAllInterfaces;

    private String logAdjacencyChanges;

    private String shutdown;

    private String areaBorderType;

    private String referenceBandwidth;

    private String maxDatabaseDescriptors;

    private String p2pRfcIncompatible;

    private String contextName;

    private OcnosCapabilityDTO capability;

    public static OcnosOspfInstanceEntity getOcnosInstanceEntityObj(Optional<OcnosOspfInstanceEntity> ocnosInstanceEntityOptional, OspfInstanceRequestDTO ospfDTO) {
        OcnosOspfInstanceEntity ocnosInstanceEntity = new OcnosOspfInstanceEntity();
        if (ocnosInstanceEntityOptional.isPresent()) {
            ocnosInstanceEntity = ocnosInstanceEntityOptional.get();
        }
        ocnosInstanceEntity.setOspfId(ospfDTO.getOspfId());
        ocnosInstanceEntity.setVrfName(ospfDTO.getVrfName() != null ? ospfDTO.getVrfName() : null);
        ocnosInstanceEntity.setRouterId(ospfDTO.getRouterId() != null ? ospfDTO.getRouterId() : null);
        ocnosInstanceEntity.setFloodReduction(ospfDTO.getFloodReduction() != null ? ospfDTO.getFloodReduction() : null);
        ocnosInstanceEntity.setDeviceId(ospfDTO.getDeviceId());
        ocnosInstanceEntity.setRfc1583Compatibility(ospfDTO.getRfc1583Compatibility() != null ? ospfDTO.getRfc1583Compatibility() : null);
        ocnosInstanceEntity.setDatabaseSummary(ospfDTO.getDatabaseSummary() != null ? ospfDTO.getDatabaseSummary() : null);
        ocnosInstanceEntity.setBfdEnableAllInterfaces(ospfDTO.getBfdEnableAllInterfaces() != null ? ospfDTO.getBfdEnableAllInterfaces() : null);
        ocnosInstanceEntity.setLogAdjacencyChanges(ospfDTO.getLogAdjacencyChanges() != null ? ospfDTO.getLogAdjacencyChanges() : null);
        ocnosInstanceEntity.setShutdown(ospfDTO.getShutdown() != null ? ospfDTO.getShutdown() : null);
        ocnosInstanceEntity.setAreaBorderType(ospfDTO.getAreaBorderType() != null ? ospfDTO.getAreaBorderType() : null);
        ocnosInstanceEntity.setReferenceBandwidth(ospfDTO.getReferenceBandwidth() != null ? ospfDTO.getReferenceBandwidth() : null);
        ocnosInstanceEntity.setMaxDatabaseDescriptors(ospfDTO.getMaxDatabaseDescriptors() != null ? ospfDTO.getMaxDatabaseDescriptors() : null);
        ocnosInstanceEntity.setP2pRfcIncompatible(ospfDTO.getP2pRfcIncompatible() != null ? ospfDTO.getP2pRfcIncompatible() : null);
        ocnosInstanceEntity.setContextName(ospfDTO.getContextName() != null ? ospfDTO.getContextName() : null);
        ocnosInstanceEntity.setCapability(OcnosCapabilityDTO.getOcnosCapabilityConfigDTO(ospfDTO));
        return ocnosInstanceEntity;
    }
}
