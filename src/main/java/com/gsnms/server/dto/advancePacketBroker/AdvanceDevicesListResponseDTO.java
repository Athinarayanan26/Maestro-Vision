package com.gsnms.server.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.gsnms.server.entity.advance.AdvanceDeviceEntity;
import com.gsnms.server.entity.advance.SystemEntity;
import com.gsnms.server.repository.advance.SystemRepository;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Map;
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
            Object rawInfo = systemEntity.getInfo();

            if (rawInfo instanceof Map) {
                Map<String, Object> infoMap = (Map<String, Object>) rawInfo;
                // Replace 'asterfusion' with ECIN

                if ("asterfusion".equalsIgnoreCase((String) infoMap.get("vendor_name"))) {
                    infoMap.put("vendor_name", "ECIN");
                }
                if (infoMap.containsKey("platform_name")) {
                    String platformName = (String) infoMap.get("platform_name");
                    platformName = platformName.replace("asterfusion", "ECIN");
                    infoMap.put("platform_name", platformName);
                }
                this.systemInfo = infoMap;
            }
        } else {
            // Add logging to see what's happening
            System.out.println("No SystemEntity found for deviceId: " + deviceId);
            this.systemInfo = null;
        }


    }

}
