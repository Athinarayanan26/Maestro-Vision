package com.gsnms.server.dto;

import com.gsnms.server.entity.DeviceLicenseEntity;
import com.gsnms.server.entity.DevicesEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Optional;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceInfoResponseDTO {

    private String deviceId;

    private String username;

    private String password;

    private String licenseKey;

    private Boolean isVerified;

    private String status;

    private String supportEndDate;

    public DeviceInfoResponseDTO(DevicesEntity devicesEntity, Optional<DeviceLicenseEntity> deviceLicenseEntityOptional) {
        this.deviceId = devicesEntity.getDeviceId();
        this.username = devicesEntity.getUsername();
        this.password = devicesEntity.getPassword();
        if (deviceLicenseEntityOptional.isPresent()) {
            this.licenseKey = deviceLicenseEntityOptional.get().getLicenseKey();
            this.isVerified = deviceLicenseEntityOptional.get().getIsVerified();
            this.status = deviceLicenseEntityOptional.get().getStatus();
            this.supportEndDate = deviceLicenseEntityOptional.get().getSupportEndDate();
        }
    }
}