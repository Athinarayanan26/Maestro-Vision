package com.gsnms.server.dto;

import com.gsnms.server.entity.DeviceProcessEntity;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.utils.ObjectToDtoConverter;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemProcessInfoResponseDTO {

    private String deviceId;

    private MemoryResponseDTO memoryInfo;

    private CPUResponseDTO cpuInfo;

    private Object thermalSensorList;

    private Object fanList;

    private Object transceiverList;

    //private List<TransponderResponseDTO> transponder;

    private String timestamp;

    public SystemProcessInfoResponseDTO(DevicesEntity devicesEntity, DeviceProcessEntity deviceProcessEntity) {
        this.deviceId = devicesEntity.getDeviceId();
        this.memoryInfo = deviceProcessEntity.getMemoryInfo();
        this.cpuInfo = deviceProcessEntity.getCpuInfo();
        this.timestamp = deviceProcessEntity.getTimestamp().toString();
        if(deviceProcessEntity.getDeviceProcessInfo() != null) {
            ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
            if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone")) {
                SystemProcessDTO systemProcessDTO = objectToDtoConverter.convertObjectToSystemProcessDTO(deviceProcessEntity.getDeviceProcessInfo());
                this.thermalSensorList = systemProcessDTO.getThermalList() != null ? ThermalResDTO.getThermalList(systemProcessDTO.getThermalList()) : null;
                this.fanList = systemProcessDTO.getFanList() != null ? FanResDTO.getFanList(systemProcessDTO.getFanList()) : null;
            } else if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
                PlatformDTO platformDTO = objectToDtoConverter.convertObjectToPlatformDTODTO(deviceProcessEntity.getDeviceProcessInfo());
                this.thermalSensorList = platformDTO.getThermalList() != null ? ThermalResDTO.getThermalListForSonic(platformDTO.getThermalList()) : null;
                this.fanList = platformDTO.getFanList() != null ? FanResDTO.getFanListForSonic(platformDTO.getFanList()) : null;
                this.transceiverList = platformDTO.getTransceiverInfo() != null ? SonicTransceiverDTO.getTransceiverList(platformDTO.getTransceiverInfo()) : null;
            }
           }
       // this.transponder = deviceProcessEntity.getTransponder();
    }

}
