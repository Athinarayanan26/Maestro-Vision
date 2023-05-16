package com.gsnms.server.dto;

import com.gsnms.server.entity.PacketBrokerCoordinatesEntity;
import com.gsnms.server.entity.XConnectCoordinatesEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class XconnectCoordinatesResponseDTO {

    private String deviceId;

    private Object nodes;

    private Object links;

    public XconnectCoordinatesResponseDTO(XConnectCoordinatesEntity xConnectCoordinatesEntity) {
        this.deviceId = xConnectCoordinatesEntity.getDeviceId();
        this.nodes = xConnectCoordinatesEntity.getNodes();
        this.links = xConnectCoordinatesEntity.getLinks();
    }

    public XconnectCoordinatesResponseDTO(PacketBrokerCoordinatesEntity packetBrokerCoordinatesEntity) {
        this.deviceId = packetBrokerCoordinatesEntity.getDeviceId();
        this.nodes = packetBrokerCoordinatesEntity.getNodes();
        this.links = packetBrokerCoordinatesEntity.getLinks();
    }
}
