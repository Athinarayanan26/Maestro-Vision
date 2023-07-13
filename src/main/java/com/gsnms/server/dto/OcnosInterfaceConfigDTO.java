package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosInterfaceConfigDTO {

    private String cost;

    private String priority;

    private String mtuIgnore;

    private String name;

    private String networkType;

    private String disableAllOspf;

    private String trafficEngineeringMetric;

    private String mtu;

    private String enableFloodReduction;

    private String enableDemandCircuit;

    private String enableBfd;

    private String disableFastReroute;

    public static OcnosInterfaceConfigDTO getOcnosInterfaceConfigDTOObj(OspfInterfaceRequestDTO ospfDTO) {
        OcnosInterfaceConfigDTO ocnosInterfaceConfigDTO = new OcnosInterfaceConfigDTO();
        ocnosInterfaceConfigDTO.setCost(ospfDTO.getCost() != null ? ospfDTO.getCost() : null);
        ocnosInterfaceConfigDTO.setPriority(ospfDTO.getPriority() != null ? ospfDTO.getPriority() : null);
        ocnosInterfaceConfigDTO.setMtuIgnore(ospfDTO.getMtuIgnore() != null ? ospfDTO.getMtuIgnore() : null);
        ocnosInterfaceConfigDTO.setName(ospfDTO.getName() != null ? ospfDTO.getName() : null);
        ocnosInterfaceConfigDTO.setNetworkType(ospfDTO.getNetworkType() != null ? ospfDTO.getNetworkType() : null);
        ocnosInterfaceConfigDTO.setDisableAllOspf(ospfDTO.getDisableAllOspf() != null ? ospfDTO.getDisableAllOspf() : null);
        ocnosInterfaceConfigDTO.setTrafficEngineeringMetric(ospfDTO.getTrafficEngineeringMetric() != null ? ospfDTO.getTrafficEngineeringMetric() : null);
        ocnosInterfaceConfigDTO.setMtu(ospfDTO.getMtu() != null ? ospfDTO.getMtu() : null);
        ocnosInterfaceConfigDTO.setEnableFloodReduction(ospfDTO.getEnableFloodReduction() != null ? ospfDTO.getEnableFloodReduction() : null);
        ocnosInterfaceConfigDTO.setEnableDemandCircuit(ospfDTO.getEnableDemandCircuit() != null ? ospfDTO.getEnableDemandCircuit() : null);
        ocnosInterfaceConfigDTO.setEnableBfd(ospfDTO.getEnableBfd() != null ? ospfDTO.getEnableBfd() : null);
        ocnosInterfaceConfigDTO.setDisableFastReroute(ospfDTO.getDisableFastReroute() != null ? ospfDTO.getDisableFastReroute() : null);
        return ocnosInterfaceConfigDTO;
    }
}
