package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.List;

@Document(collection = "packet_broker_coordinates")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class PacketBrokerCoordinatesEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private Object nodes;

    private Object links;

    private List<String> mapList;

    private List<String> portChannelList;

}
