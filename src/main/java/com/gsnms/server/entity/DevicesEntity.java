package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.List;
import java.util.Set;

@Document(collection = "devices")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DevicesEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String hostname;

    private String previousOsVersion;

    private String osVersion;

    private String username;

    private String password;

    private String status;

    private Object interfaces;

    private Boolean isPIU;

    private String pingTime;

    private Object systemInfo;

    private String softwareVersion;

    private Set<String> customGraphFieldList;

    private List<CustomOidResponseDTO> customOidFieldList;

    private List<SonicPortChannelInterfaceList> portChannelInterfaceList;

    private List<LldpEntity> lldp;

    private String systemDescription;

    private String systemName;

    private String version;

    private String systemModel;

}