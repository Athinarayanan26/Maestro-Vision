package com.gsnms.scheduler.dto;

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

    public PlatformDTO(JSONObject platformObj) {
        this.fanInfo = platformObj.has("fan_info") ? SonicFanDTO.getFanList(platformObj.getJSONArray("fan_info")) : new ArrayList<>();
        this.psuInfo = platformObj.has("psu_info") ? SonicPSUDTO.getPSUList(platformObj.getJSONArray("psu_info")) : new ArrayList<>();
    }
}
