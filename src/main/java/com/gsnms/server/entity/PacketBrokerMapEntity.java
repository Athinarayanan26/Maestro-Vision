package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document("packet_broker_map")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class PacketBrokerMapEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String mapId;

    private String from;

    private String to;

    private String pushVlan;

    private String description;
}
