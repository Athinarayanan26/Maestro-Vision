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

    private Long ruleId;

    private String action;

    private String ipdst;

    private String ttl;

    private String protocol;

    private Integer counters;

    private String priority;

    private String stats;

    private String srcmac;

    private String destmac;

    private String ethertype;

    private String ipsrc;

    private String srcipv6;

    private String smask;

    private String dstipv6;

    private String dmask;

    private String src_l4port;

    private String dst_l4port;

    private String innervlan;

    private String outervlan;

    private Boolean isMatchAll;

}
