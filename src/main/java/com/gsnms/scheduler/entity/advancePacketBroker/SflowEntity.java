package com.gsnms.scheduler.entity.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.arangodb.springframework.annotation.Field;
import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import javax.persistence.*;
import java.util.HashMap;
import java.util.Map;

@Document(collection = "sflow")
@Data
@AllArgsConstructor
@NoArgsConstructor

public class SflowEntity {
//    @Id
//    private Long id;
//
//    @ArangoId
//    private String arangoId;
//
//    private String deviceId;
//
//    private String osVersion;
//
//    private String username;
//
//    private String password;
//
//    private String status;
//
//    private Object sflowStat;
//
//    private Object sflowConfig; //dynamic data types
@Id
private String id;

    private String deviceId;

    @Field("dmac")
    private String dmac;

    @Field("dst_ip")
    private String dstIp;

    @Field("dst_port")
    private Integer dstPort;

    @Field("sflow_enable")
    private Integer sflowEnable;

    @Field("sflow_flow_drop_enable")
    private Integer sflowFlowDropEnable;

    @Field("smac")
    private String smac;

    @Field("src_ip")
    private String srcIp;

    @Field("src_port")
    private Integer srcPort;

    @Field("version")
    private Integer version;

    @Field("dynamicFields")
    private Map<String, String> dynamicFields = new HashMap<>();

    @JsonAnyGetter
    public Map<String, String> getDynamicFields() {
        return dynamicFields;
    }

    @JsonAnySetter
    public void setDynamicField(String key, String value) {
        this.dynamicFields.put(key, value);
    }


}
