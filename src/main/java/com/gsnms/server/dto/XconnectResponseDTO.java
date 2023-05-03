package com.gsnms.server.dto;

import com.gsnms.server.entity.XConnectEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class XconnectResponseDTO {

    private String deviceId;

    private String connectionName;

    private String port1;

    private String port2;

    private String backup1;

    private String backup2;

    private Boolean mode;

    public XconnectResponseDTO(XConnectEntity xConnectEntity) {
        this.deviceId = xConnectEntity.getDeviceId();
        this.connectionName = xConnectEntity.getConnectionName();
        this.port1 = xConnectEntity.getPort1();
        this.port2 = xConnectEntity.getPort2();
        this.backup1 = xConnectEntity.getBackup1();
        this.backup2 = xConnectEntity.getBackup2();
        this.mode = xConnectEntity.getMode();
    }
}
