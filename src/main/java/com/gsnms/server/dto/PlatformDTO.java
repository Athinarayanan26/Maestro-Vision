package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PlatformDTO {

    private List<SonicFanDTO> fanInfo;

    private List<SonicPSUDTO> psuInfo;

    private SonicSystemVersionDTO sysVersionInfo;

    public PlatformDTO(PlatformDTO platformDTO) {
        this.fanInfo = platformDTO.getFanInfo();
        this.psuInfo = platformDTO.getPsuInfo();
        this.sysVersionInfo = platformDTO.getSysVersionInfo();
    }
}
