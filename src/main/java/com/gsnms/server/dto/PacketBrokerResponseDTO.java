package com.gsnms.server.dto;

import com.gsnms.server.entity.MapEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PacketBrokerResponseDTO {

    private XconnectCoordinatesResponseDTO packetBrokerCoordinates;

    private List<MapEntity> mapEntityList;

<<<<<<< Updated upstream
    private Object position;
=======
    private List<PortChannelListDTO> portChannelList;

>>>>>>> Stashed changes
}
