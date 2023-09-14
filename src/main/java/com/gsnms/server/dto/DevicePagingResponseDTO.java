package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DevicePagingResponseDTO {

    private List<DeviceListResponseDTO> deviceListResponseDTO;

    private Integer totalSize;

    private Integer reachableCount;

    private Integer unreachableCount;
}
