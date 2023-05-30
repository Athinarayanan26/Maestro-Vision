package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class StatisticsDTO {

    private List<InterfaceStatisticsDTO> interfaceStatistics;

    private Map<String, XConnectStatisticsDTO> xConnectStatistics;
}
