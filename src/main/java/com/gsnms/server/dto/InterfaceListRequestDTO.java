package com.gsnms.server.dto;

import lombok.Data;

@Data
public class InterfaceListRequestDTO {

    private String deviceId;

    private String interfaceName;
}
