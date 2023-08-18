package com.gsnms.server.dto;

import com.gsnms.server.entity.OcnosISISInstanceEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ISISInstanceDTO {

    private String deviceId;

    private String vrfName;

    private String instance;

    public ISISInstanceDTO(OcnosISISInstanceEntity ocnosISISInstance) {
        this.deviceId = ocnosISISInstance.getDeviceId();
        this.vrfName = ocnosISISInstance.getVrfName();
        this.instance = ocnosISISInstance.getInstance();
    }
}
