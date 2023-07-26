package com.gsnms.server.dto;

import com.gsnms.server.entity.OcnosOspfInstanceEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OspfInstanceRequestDTO {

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

    private String disableCspf;

    private String enableVrfLite;

    private String disableOpaqueLsa;

    private String disableTrafficEngineering;

    private String disableGracefulRestart;

    private String linkLocalSignaling;

    private String instance;

    public OspfInstanceRequestDTO(OcnosOspfInstanceEntity ocnosInstanceEntity) {
        this.deviceId = ocnosInstanceEntity.getDeviceId();
        this.ospfId = ocnosInstanceEntity.getOspfId();
        this.vrfName = ocnosInstanceEntity.getVrfName();
        this.routerId = ocnosInstanceEntity.getRouterId();
        this.floodReduction = ocnosInstanceEntity.getFloodReduction();
        this.rfc1583Compatibility = ocnosInstanceEntity.getRfc1583Compatibility();
        this.databaseSummary = ocnosInstanceEntity.getDatabaseSummary();
        this.bfdEnableAllInterfaces = ocnosInstanceEntity.getBfdEnableAllInterfaces();
        this.logAdjacencyChanges = ocnosInstanceEntity.getLogAdjacencyChanges();
        this.shutdown = ocnosInstanceEntity.getShutdown();
        this.areaBorderType = ocnosInstanceEntity.getAreaBorderType();
        this.referenceBandwidth = ocnosInstanceEntity.getReferenceBandwidth();
        this.maxDatabaseDescriptors = ocnosInstanceEntity.getMaxDatabaseDescriptors();
        this.p2pRfcIncompatible = ocnosInstanceEntity.getP2pRfcIncompatible();
        this.contextName = ocnosInstanceEntity.getContextName();
        this.disableCspf = ocnosInstanceEntity.getCapability().getDisableCspf();
        this.enableVrfLite = ocnosInstanceEntity.getCapability().getEnableVrfLite();
        this.disableOpaqueLsa = ocnosInstanceEntity.getCapability().getDisableOpaqueLsa();
        this.disableTrafficEngineering = ocnosInstanceEntity.getCapability().getDisableTrafficEngineering();
        this.disableGracefulRestart = ocnosInstanceEntity.getCapability().getDisableGracefulRestart();
        this.linkLocalSignaling = ocnosInstanceEntity.getCapability().getLinkLocalSignaling();
    }

    public static List<OcnosOspfInstanceEntity> getOspfInstanceRequestDTO(List<OcnosOspfInstanceEntity> ocnosOspfInstanceEntityList) {
        List<OcnosOspfInstanceEntity> ospfInstanceRequestList = new ArrayList<>();
        ocnosOspfInstanceEntityList.forEach(ocnosOspfInstanceEntity -> {
            OcnosOspfInstanceEntity ocnosOspfInstance = new OcnosOspfInstanceEntity();
            ocnosOspfInstance.setDeviceId(ocnosOspfInstanceEntity.getDeviceId());
            ocnosOspfInstance.setOspfId(ocnosOspfInstanceEntity.getOspfId());
            ocnosOspfInstance.setVrfName(ocnosOspfInstanceEntity.getVrfName());
            ocnosOspfInstance.setRouterId(ocnosOspfInstanceEntity.getRouterId());
            ocnosOspfInstance.setFloodReduction(ocnosOspfInstanceEntity.getFloodReduction());
            ocnosOspfInstance.setRfc1583Compatibility(ocnosOspfInstanceEntity.getRfc1583Compatibility());
            ocnosOspfInstance.setDatabaseSummary(ocnosOspfInstanceEntity.getDatabaseSummary());
            ocnosOspfInstance.setBfdEnableAllInterfaces(ocnosOspfInstanceEntity.getBfdEnableAllInterfaces());
            ocnosOspfInstance.setLogAdjacencyChanges(ocnosOspfInstanceEntity.getLogAdjacencyChanges());
            ocnosOspfInstance.setShutdown(ocnosOspfInstanceEntity.getShutdown());
            ocnosOspfInstance.setAreaBorderType(ocnosOspfInstanceEntity.getAreaBorderType());
            ocnosOspfInstance.setReferenceBandwidth(ocnosOspfInstanceEntity.getReferenceBandwidth());
            ocnosOspfInstance.setMaxDatabaseDescriptors(ocnosOspfInstanceEntity.getMaxDatabaseDescriptors());
            ocnosOspfInstance.setP2pRfcIncompatible(ocnosOspfInstanceEntity.getP2pRfcIncompatible());
            ocnosOspfInstance.setContextName(ocnosOspfInstanceEntity.getContextName());
            ocnosOspfInstance.getCapability().setDisableCspf(ocnosOspfInstanceEntity.getCapability().getDisableCspf());
            ocnosOspfInstance.getCapability().setEnableVrfLite(ocnosOspfInstanceEntity.getCapability().getEnableVrfLite());
            ocnosOspfInstance.getCapability().setDisableOpaqueLsa(ocnosOspfInstanceEntity.getCapability().getDisableOpaqueLsa());
            ocnosOspfInstance.getCapability().setDisableTrafficEngineering(ocnosOspfInstanceEntity.getCapability().getDisableTrafficEngineering());
            ocnosOspfInstance.getCapability().setDisableGracefulRestart(ocnosOspfInstanceEntity.getCapability().getDisableGracefulRestart());
            ocnosOspfInstance.getCapability().setLinkLocalSignaling(ocnosOspfInstanceEntity.getCapability().getLinkLocalSignaling());
            ospfInstanceRequestList.add(ocnosOspfInstance);
        });
        return ospfInstanceRequestList;
    }
}
