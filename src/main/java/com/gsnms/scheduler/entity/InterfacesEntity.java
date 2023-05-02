package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.arangodb.springframework.annotation.Relations;
import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Collection;

@Document("interfaces")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfacesEntity {

    @Id // db document field: _key
    private String id;

    @ArangoId // db document field: _id
    private String arangoId;

    private String toLinkName;

    private String fromLinkName;

    private String deviceId;

    private String direction;

    private String hostname;

    private String status;

    private String osVersion;

    private String ipAddress;

    @JsonIgnore
    @Relations(edges = InterfaceEdgeEntity.class, lazy = true)
    private Collection<InterfacesEntity> interfaces;

}
