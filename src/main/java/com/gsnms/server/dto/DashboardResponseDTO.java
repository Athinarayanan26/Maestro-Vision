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

    private Integer transponderCount = 0;

    private DeviceStatusDTO deviceStatus;

    private Map<Boolean, Long> transponderStatus;

    private Map<String, Long> osDistribution;

    private Map<String, Long> hardwareDistribution;

    private DashboardUptimeDTO uptime;

    private Map<String, Double> cpuUtilization;

    private Map<String, Integer> memoryUtilization;

    private Map<String, Integer> pingDelay;

    private Map<String, Double> transponderSnr;

    private Integer transceiverCount = 0;

}
