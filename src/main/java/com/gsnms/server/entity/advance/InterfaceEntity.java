package com.gsnms.server.entity.advance;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "interface_advance")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceEntity {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private Object config;

    private Object stat;

    private Object interfacestatus;

    // private Object phyinfo;

    private Object intfconfig;

    private Object intfinfo;

    private Object phyStat;

    private Object phyConfig;

    private Object pcapStatus;

}
