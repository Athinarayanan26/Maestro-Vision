package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "rule")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class RuleEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String mapId;

    private String ruleId;

    private String action;

    private String ipdst;

    private String ttl;

    private String protocol;

    private String counters;

    private String priority;

}
