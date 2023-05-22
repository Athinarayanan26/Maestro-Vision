package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceInterfaceDTO {

    private String name;

    private String port_speed;

    private String operation_status;

    private String admin_status;

    private String deviceId;

}

