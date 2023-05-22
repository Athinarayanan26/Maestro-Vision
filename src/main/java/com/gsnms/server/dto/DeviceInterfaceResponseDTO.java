package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceInterfaceResponseDTO {

    private String name;

    private String port_speed;

    private String operation_status;

    private String admin_status;

    private String deviceId;

}
