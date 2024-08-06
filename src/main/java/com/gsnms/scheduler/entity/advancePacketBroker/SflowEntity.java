package com.gsnms.scheduler.entity.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.arangodb.springframework.annotation.Field;
import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.scheduler.dto.advancePacketBroker.SflowConfigDTO;
import com.gsnms.scheduler.dto.advancePacketBroker.SflowStatDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

import javax.persistence.*;
import java.util.HashMap;
import java.util.Map;

@Document(collection = "sflow")
@Data
//@AllArgsConstructor
//@NoArgsConstructor

public class SflowEntity {
    @Id
    private Long id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String osVersion;

    private String username;

    private String password;

    private String status;

    private Object sflowStat;

    private Object sflowConfig;
}
