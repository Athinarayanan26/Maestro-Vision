package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceResDTO {

    private String name;

    private String operationStatus;

    private String adminStatus;

    private String lanes;

    private String alias;

    private String inOctets;

    private String inUnicastPkts;

    private String inBroadcastPkts;

    private String inMulticastPkts;

    private String inDiscards;

    private String inErrors;

    private String inUnknownProtos;

    private String outOctets;

    private String outUnicastPkts;

    private String outBroadcastPkts;

    private String outMulticastPkts;

    private String outDiscards;

    private String outErrors;

    private String mtu;

    private String interfaceType;

    private Boolean autoNegotiate;

    private String speed;

    private String fec;

    public InterfaceResDTO(InterfaceDTO dto) {
        this.name = dto.getName();
        this.operationStatus = dto.getState().getOperationStatus();
        this.adminStatus = dto.getState().getAdminStatus();
        this.lanes = dto.getState().getLanes();
        this.alias = dto.getState().getAlias();
        this.inOctets = dto.getState().getCounters().getInOctets();
        this.inUnicastPkts = dto.getState().getCounters().getInUnicastPkts();
        this.inBroadcastPkts = dto.getState().getCounters().getInBroadcastPkts();
        this.inMulticastPkts = dto.getState().getCounters().getInMulticastPkts();
        this.inDiscards = dto.getState().getCounters().getInDiscards();
        this.inErrors = dto.getState().getCounters().getInErrors();
        this.inUnknownProtos = dto.getState().getCounters().getInUnknownProtos();
        this.outOctets = dto.getState().getCounters().getOutOctets();
        this.outUnicastPkts = dto.getState().getCounters().getOutUnicastPkts();
        this.outBroadcastPkts = dto.getState().getCounters().getOutBroadcastPkts();
        this.outMulticastPkts = dto.getState().getCounters().getOutMulticastPkts();
        this.outDiscards = dto.getState().getCounters().getOutDiscards();
        this.outErrors = dto.getState().getCounters().getOutErrors();
        this.mtu = dto.getState().getCounters().getEthernet().getMtu();
        this.interfaceType = dto.getState().getCounters().getEthernet().getInterfaceType();
        this.autoNegotiate = dto.getState().getCounters().getEthernet().getAutoNegotiate();
        this.speed = dto.getState().getCounters().getEthernet().getSpeed();
        this.fec = dto.getState().getCounters().getEthernet().getFec();
    }

    public InterfaceResDTO(SonicInterfaceResponseDTO sonicInterfaceResponseDTO) {
    }

    public static int extractNumericValue(InterfaceResDTO deviceInterfaceResponseDTO) {
        String numericPart = deviceInterfaceResponseDTO.getName().replaceAll("_", "").replaceAll("[^0-9]", "");
        return Integer.parseInt(numericPart);
    }

}
