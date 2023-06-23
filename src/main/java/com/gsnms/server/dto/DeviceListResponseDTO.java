package com.gsnms.server.dto;

import com.arangodb.springframework.annotation.ArangoId;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.utils.ObjectToDtoConverter;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceListResponseDTO {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String previousOsVersion;

    private String osVersion;

    private String username;

    private String status;

    private Object systemInfo;

    private String pingDelay;

    private MemoryResponseDTO memoryInfo;

    private CPUResponseDTO cpuInfo;

    public DeviceListResponseDTO(DevicesEntity devicesEntity) {
        this.id = devicesEntity.getId();
        this.arangoId = devicesEntity.getArangoId();
        this.deviceId = devicesEntity.getDeviceId();
        this.previousOsVersion = devicesEntity.getPreviousOsVersion();
        this.osVersion = devicesEntity.getOsVersion();
        this.username = devicesEntity.getUsername();
        this.status = devicesEntity.getStatus();
        this.pingDelay = devicesEntity.getPingTime();
        if (devicesEntity.getSystemInfo() != null) {
            ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
            if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone"))
                this.systemInfo = new SystemInfoDTO(objectToDtoConverter.convertObjectToSystemProcessDTO(devicesEntity.getSystemInfo()));
            else if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic"))
                this.systemInfo = new PlatformDTO(objectToDtoConverter.convertObjectToPlatformDTODTO(devicesEntity.getSystemInfo())).getSysVersionInfo();
        }
    }
}
