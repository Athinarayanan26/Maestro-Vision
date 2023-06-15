package com.gsnms.server.dto;

import com.gsnms.server.entity.DevicesEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceInfoResponseDTO {

    private String deviceId;

    private String username;

    private String password;

    public DeviceInfoResponseDTO(DevicesEntity devicesEntity) {
        this.deviceId = devicesEntity.getDeviceId();
        this.username = devicesEntity.getUsername();
        this.password = devicesEntity.getPassword();
    }
}