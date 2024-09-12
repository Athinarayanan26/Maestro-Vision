package com.gsnms.server.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpIpGlobalCfgSetDTO {
    private String deviceId;
    private Boolean isUpdate;
    private Object tcp_default_mss;
}
