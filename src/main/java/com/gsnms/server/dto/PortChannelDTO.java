package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class PortChannelDTO {

    private String admin_status;

    private String member_ports;

    private String deviceId;

    private String portId;

    private Boolean isUpdate;
}
