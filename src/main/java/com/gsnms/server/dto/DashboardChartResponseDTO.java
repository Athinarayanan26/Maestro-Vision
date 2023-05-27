package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardChartResponseDTO {

    private String deviceId;

    private String pingDelay;

    private MemoryResponseDTO memoryInfo;

    private CPUResponseDTO cpuInfo;
}
