package com.gsnms.server.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceRequestDTO {
    private String srcIp;

    private String deviceId;
    private Boolean isUpdate;


}
