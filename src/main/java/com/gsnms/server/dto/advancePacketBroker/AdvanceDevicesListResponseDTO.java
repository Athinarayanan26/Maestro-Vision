package com.gsnms.server.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.gsnms.server.dto.advanceResponse.SystemCpuDTO;
import com.gsnms.server.dto.advanceResponse.SystemInfoDTO;
import com.gsnms.server.entity.advance.AdvanceDeviceEntity;
import com.gsnms.server.entity.advance.SystemEntity;
import com.gsnms.server.repository.advance.SystemRepository;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceDevicesListResponseDTO {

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

    private Object systemStatus;
    public AdvanceDevicesListResponseDTO(AdvanceDeviceEntity devicesEntity, SystemRepository systemRepository) {
        this.id = devicesEntity.getId();
        this.arangoId = devicesEntity.getArangoId();
        this.deviceId = devicesEntity.getDeviceId();
        this.previousOsVersion = devicesEntity.getPreviousOsVersion();
        this.osVersion = devicesEntity.getOsVersion();
        this.username = devicesEntity.getUsername();
        this.status = devicesEntity.getStatus();

        Optional<SystemEntity> systemInfoEntity = systemRepository.findByDeviceId(devicesEntity.getDeviceId());

        if (systemInfoEntity.isPresent()) {
            SystemEntity systemEntity = systemInfoEntity.get();
            this.systemInfo = systemEntity.getInfo();
        } else {
            // Add logging to see what's happening
            System.out.println("No SystemEntity found for deviceId: " + deviceId);
            this.systemInfo = null;
        }


    }

}
