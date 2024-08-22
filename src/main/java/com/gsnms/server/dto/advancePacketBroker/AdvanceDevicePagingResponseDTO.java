package com.gsnms.server.dto.advancePacketBroker;

import com.gsnms.server.dto.DeviceListResponseDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceDevicePagingResponseDTO {
    private List<AdvanceDevicesListResponseDTO> deviceListResponseDTO;

    private List<DeviceListResponseDTO> deviceResponseDTO;

    private Integer totalSize;

    private Long reachableCount;

    private Long unreachableCount;
}
