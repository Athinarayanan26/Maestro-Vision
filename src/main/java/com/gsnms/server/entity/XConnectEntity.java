package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "xconnect")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class XConnectEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String connectionName;

    private String port1;

    private String port2;

    private String backup1;

    private String backup2;

    private Boolean mode;

}
