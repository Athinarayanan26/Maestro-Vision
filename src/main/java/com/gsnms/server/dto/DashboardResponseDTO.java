package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardResponseDTO {

    private Integer deviceCount = 0;

    private DeviceStatusDTO deviceStatus;

    private DeviceTransponderDTO transponderStatus;

    private Map<String, Integer> osDistribution;

    private Map<String, Integer> hardwareDistribution;

    private String pingTime;

    private Integer reachableCount = 0;

    private Integer notReachableCount = 0;

    private List<DeviceListResponseDTO> deviceListResponseDTO;

}
