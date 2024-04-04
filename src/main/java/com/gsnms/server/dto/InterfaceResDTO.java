package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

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

    private List<String> supportedSpeeds;

    private Boolean isLicensed;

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
        this.supportedSpeeds = convertSupportedSpeeds(sonicInterfaceResponseDTO.getSupportedSpeeds());
        this.isLicensed = sonicInterfaceResponseDTO.getIsLicensed();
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

    private List<String> convertSupportedSpeeds(String supportedSpeeds) {
        if (supportedSpeeds != null) {
            List<String> supportedSpeedList = new ArrayList<>();
            Stream.of(supportedSpeeds.split(",")).collect(Collectors.toList()).forEach(supportedSpeed -> supportedSpeedList.add(supportedSpeed));
            return supportedSpeedList;
        }
        return null;
    }

    public static int extractNumericValue(InterfaceResDTO deviceInterfaceResponseDTO) {
        String numericPart = deviceInterfaceResponseDTO.getName().replaceAll("_", "").replaceAll("[^0-9]", "");
        return Integer.parseInt(numericPart);
    }

}
