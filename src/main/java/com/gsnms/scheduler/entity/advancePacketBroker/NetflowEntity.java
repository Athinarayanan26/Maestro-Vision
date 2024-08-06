package com.gsnms.scheduler.entity.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.scheduler.dto.advancePacketBroker.NetflowConfigDTO;
import com.gsnms.scheduler.dto.advancePacketBroker.NetflowStatDTO;
import lombok.Data;
import org.springframework.data.annotation.Id;

@Document(collection = "netflow")
@Data
//@AllArgsConstructor
//@NoArgsConstructor

public class NetflowEntity {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String osVersion;

    private String username;

    private String password;

    private String status;

    public NetflowStatDTO netflowStat;

    public NetflowConfigDTO netflowConfig;

    public NetflowEntity () {
        netflowStat = new NetflowStatDTO ();
        netflowConfig = new NetflowConfigDTO();
    }

}
