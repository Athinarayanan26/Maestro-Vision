package com.gsnms.server.dto.advanceResponse;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor


public class SflowStatDTO {
    private Map<String, SflowStatListDTO> sflowStats;

    public Map<String, SflowStatListDTO> getSflowStats() {
        return sflowStats;
    }

    public void setSflowStats(Map<String, SflowStatListDTO> sflowStats) {
        this.sflowStats = sflowStats;
    }
}
