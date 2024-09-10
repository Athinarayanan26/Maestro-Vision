package com.gsnms.server.entity.advance;


import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "tcp_encap")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpEncapEntity {
    @Id
    private String id;

    @ArangoId
    private String arangoId;
    private String deviceId;

    private Object config_servers;

    private Object config_intf;

    private Object stat_intf;

    private Object stat_servers;

    private Object common;

}
