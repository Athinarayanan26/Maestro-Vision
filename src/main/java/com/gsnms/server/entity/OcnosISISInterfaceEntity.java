package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.ISISInterfaceDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "ocnos_isis_interface")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosISISInterfaceEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String interfaceName;

    private String authentication;

    private String bfd;

    private String circuitType;

    private String csnpInterval;

    private String fastReroute;

    private String hello;

    private String helloInterval;

    private String helloMultiplier;

    private String lspInterval;

    private String meshGroup;

    private String metric;

    private String network;

    private String password;

    private String priority;

    private String restartHelloInterval;

    private String retransmitInterval;

    private String tag;

    private String teMetric;

    private String wideMetric;

    private String ipv4InstanceTag;

    private String level;

    public static OcnosISISInterfaceEntity getOcnosISISInterfaceObj(Optional<OcnosISISInterfaceEntity> interfaceEntityOptional, ISISInterfaceDTO interfaceDTO) {
        OcnosISISInterfaceEntity ocnosISISInterfaceEntity = new OcnosISISInterfaceEntity();
        if (interfaceEntityOptional.isPresent()) {
            ocnosISISInterfaceEntity = interfaceEntityOptional.get();
        }
        ocnosISISInterfaceEntity.setDeviceId(interfaceDTO.getDeviceId());
        ocnosISISInterfaceEntity.setInterfaceName(interfaceDTO.getInterfaceName());
        ocnosISISInterfaceEntity.setAuthentication(interfaceDTO.getAuthentication());
        ocnosISISInterfaceEntity.setBfd(interfaceDTO.getBfd());
        ocnosISISInterfaceEntity.setCircuitType(interfaceDTO.getCircuitType());
        ocnosISISInterfaceEntity.setCsnpInterval(interfaceDTO.getCsnpInterval());
        ocnosISISInterfaceEntity.setFastReroute(interfaceDTO.getFastReroute());
        ocnosISISInterfaceEntity.setHello(interfaceDTO.getHello());
        ocnosISISInterfaceEntity.setHelloInterval(interfaceDTO.getHelloInterval());
        ocnosISISInterfaceEntity.setHelloMultiplier(interfaceDTO.getHelloMultiplier());
        ocnosISISInterfaceEntity.setLspInterval(interfaceDTO.getLspInterval());
        ocnosISISInterfaceEntity.setMeshGroup(interfaceDTO.getMeshGroup());
        ocnosISISInterfaceEntity.setMetric(interfaceDTO.getMetric());
        ocnosISISInterfaceEntity.setNetwork(interfaceDTO.getNetwork());
        ocnosISISInterfaceEntity.setPassword(interfaceDTO.getPassword());
        ocnosISISInterfaceEntity.setPriority(interfaceDTO.getPriority());
        ocnosISISInterfaceEntity.setRestartHelloInterval(interfaceDTO.getRestartHelloInterval());
        ocnosISISInterfaceEntity.setRetransmitInterval(interfaceDTO.getRetransmitInterval());
        ocnosISISInterfaceEntity.setTag(interfaceDTO.getTag());
        ocnosISISInterfaceEntity.setTeMetric(interfaceDTO.getTeMetric());
        ocnosISISInterfaceEntity.setWideMetric(interfaceDTO.getWideMetric());
        ocnosISISInterfaceEntity.setIpv4InstanceTag(interfaceDTO.getIpv4InstanceTag());
        ocnosISISInterfaceEntity.setLevel(interfaceDTO.getLevel());
        return ocnosISISInterfaceEntity;
    }
}
