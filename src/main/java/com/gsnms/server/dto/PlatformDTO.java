package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PlatformDTO {

    private List<SonicFanDTO> fanList;

    private List<SonicPSUDTO> psuList;

    private List<SonicThermalDTO> thermalList;

    private List<SonicTransceiverDTO> transceiverInfo;

    private SonicSystemVersionDTO sysVersionInfo;

    public PlatformDTO(PlatformDTO platformDTO) {
        this.fanList = platformDTO.getFanList();
        this.psuList = platformDTO.getPsuList();
        this.thermalList = platformDTO.getThermalList();
        this.sysVersionInfo = platformDTO.getSysVersionInfo();
        this.transceiverInfo = platformDTO.getTransceiverInfo();
    }
}
