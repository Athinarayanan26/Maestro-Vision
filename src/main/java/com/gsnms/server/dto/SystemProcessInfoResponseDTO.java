package com.gsnms.server.dto;

import com.gsnms.server.entity.DeviceProcessEntity;
import com.gsnms.server.entity.DevicesEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemProcessInfoResponseDTO {

    private String deviceId;

    private String softwareVersion;

    private MemoryResponseDTO memoryInfo;

    private CPUResponseDTO cpuInfo;

    private Object thermalSensorList;

    private Object fanList;

    //private List<TransponderResponseDTO> transponder;

    private Instant timestamp;

    public SystemProcessInfoResponseDTO(DevicesEntity devicesEntity, DeviceProcessEntity deviceProcessEntity) {
        this.deviceId = devicesEntity.getDeviceId();
        this.memoryInfo = deviceProcessEntity.getMemoryInfo();
        this.cpuInfo = deviceProcessEntity.getCpuInfo();
        this.timestamp = deviceProcessEntity.getTimestamp();
        this.thermalSensorList = deviceProcessEntity.getThermalSensorList();
        this.fanList = deviceProcessEntity.getFanList();
        this.softwareVersion = devicesEntity.getSoftwareVersion();
       // this.transponder = deviceProcessEntity.getTransponder();
    }
}
