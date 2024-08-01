package com.gsnms.server.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.gsnms.server.entity.AdvanceDeviceEntity;
import com.gsnms.server.entity.DevicesEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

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
    public AdvanceDevicesListResponseDTO(AdvanceDeviceEntity devicesEntity) {
        this.id = devicesEntity.getId();
        this.arangoId = devicesEntity.getArangoId();
        this.deviceId = devicesEntity.getDeviceId();
        this.previousOsVersion = devicesEntity.getPreviousOsVersion();
        this.osVersion = devicesEntity.getOsVersion();
        this.username = devicesEntity.getUsername();
        this.status = devicesEntity.getStatus();
        //enga some condition is there why..?
        this.systemInfo = devicesEntity.getSystemInfo();



    }

}
