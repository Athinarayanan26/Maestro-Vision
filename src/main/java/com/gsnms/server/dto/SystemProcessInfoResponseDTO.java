package com.gsnms.server.dto;

import com.gsnms.server.entity.DeviceProcessEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemProcessInfoResponseDTO {

    private String deviceId;

    private MemoryResponseDTO memoryInfo;

    private CPUResponseDTO cpuInfo;

    private Object thermalSensorList;

    private Object fanList;

    //private List<TransponderResponseDTO> transponder;

    private Instant timestamp;

    public SystemProcessInfoResponseDTO(DeviceProcessEntity deviceProcessEntity) {
        this.deviceId = deviceProcessEntity.getDeviceId();
        this.memoryInfo = deviceProcessEntity.getMemoryInfo();
        this.cpuInfo = deviceProcessEntity.getCpuInfo();
        this.timestamp = deviceProcessEntity.getTimestamp();
        this.thermalSensorList = deviceProcessEntity.getThermalSensorList();
        this.fanList = deviceProcessEntity.getFanList();
       // this.transponder = deviceProcessEntity.getTransponder();
    }
}
