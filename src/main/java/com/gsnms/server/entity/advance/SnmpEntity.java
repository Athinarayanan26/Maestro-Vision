package com.gsnms.server.entity.advance;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "snmp")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class SnmpEntity {
    @Id
    private String id;

    @ArangoId
    private String arangoId;
    private String deviceId;
    private Object config;

    private Object community;

    private Object traps;

    private Object informs;

    private Object usmuser;

    private Object sync;


}
