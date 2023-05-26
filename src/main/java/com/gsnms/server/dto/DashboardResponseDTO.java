package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardResponseDTO {

    private Integer deviceCount = 0;

    private Integer reachableCount = 0;

    private Integer NotReachableCount = 0;

    private List<DeviceListResponseDTO> deviceListResponseDTO;

}
