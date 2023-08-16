package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceResDTO {

    private String name;

    private String operationStatus;

    private Boolean adminStatus;

    private String lanes;

    private String alias;

    private String speed;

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

    private String fec;

    private String description;

    private String lagValue;

    private String sourcePortLabel;

    private String breakoutMode;

    public InterfaceResDTO(InterfaceDTO dto) {
        this.name = dto.getName();
        this.operationStatus = dto.getState().getOperationStatus();
        this.adminStatus = dto.getState().getAdminStatus().equalsIgnoreCase("up") ? true : false;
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

    public InterfaceResDTO(SonicInterfaceResponseDTO sonicInterfaceResponseDTO, List<SonicPortChannelInterfaceList> sonicPortChannelInterfaceList) {
        this.name = sonicInterfaceResponseDTO.getName();
        this.operationStatus = sonicInterfaceResponseDTO.getOperationStatus();
        this.adminStatus = sonicInterfaceResponseDTO.getAdminStatus().equalsIgnoreCase("up") ? true : false;
        this.lanes = sonicInterfaceResponseDTO.getLanes();
        this.alias = sonicInterfaceResponseDTO.getAlias();
        this.speed = sonicInterfaceResponseDTO.getSpeed();
        this.description = sonicInterfaceResponseDTO.getDescription();
        this.sourcePortLabel = sonicInterfaceResponseDTO.getSourcePortLabel();
        this.breakoutMode = sonicInterfaceResponseDTO.getBreakoutMode();
//        this.autoNegotiate = sonicInterfaceResponseDTO.getAutoneg() != null ? sonicInterfaceResponseDTO.getAutoneg().equalsIgnoreCase("up") ? true : false : false;
        this.mtu = sonicInterfaceResponseDTO.getMtu();
        for (SonicPortChannelInterfaceList sonicPortChannelInterface : sonicPortChannelInterfaceList) {
            if (sonicPortChannelInterface.getMemberPorts().contains(sonicInterfaceResponseDTO.getName())) {
                this.lagValue = sonicPortChannelInterface.getName().replace("PortChannel", "");
                break;
            }
        }
        if (sonicInterfaceResponseDTO.getCounters() != null) {
            this.inOctets = sonicInterfaceResponseDTO.getCounters().getInOctets();
            this.inUnicastPkts = sonicInterfaceResponseDTO.getCounters().getInUnicastPkts();
            this.inBroadcastPkts = sonicInterfaceResponseDTO.getCounters().getInBroadcastPkts();
            this.inMulticastPkts = sonicInterfaceResponseDTO.getCounters().getInMulticastPkts();
            this.inDiscards = sonicInterfaceResponseDTO.getCounters().getInDiscards();
            this.inErrors = sonicInterfaceResponseDTO.getCounters().getInErrors();
            this.inUnknownProtos = sonicInterfaceResponseDTO.getCounters().getInUnknownProtos();
            this.outOctets = sonicInterfaceResponseDTO.getCounters().getOutOctets();
            this.outUnicastPkts = sonicInterfaceResponseDTO.getCounters().getOutUnicastPkts();
            this.outBroadcastPkts = sonicInterfaceResponseDTO.getCounters().getOutBroadcastPkts();
            this.outMulticastPkts = sonicInterfaceResponseDTO.getCounters().getOutMulticastPkts();
            this.outDiscards = sonicInterfaceResponseDTO.getCounters().getOutDiscards();
            this.outErrors = sonicInterfaceResponseDTO.getCounters().getOutErrors();
        }
    }

    public static int extractNumericValue(InterfaceResDTO deviceInterfaceResponseDTO) {
        String numericPart = deviceInterfaceResponseDTO.getName().replaceAll("_", "").replaceAll("[^0-9]", "");
        return Integer.parseInt(numericPart);
    }

}
