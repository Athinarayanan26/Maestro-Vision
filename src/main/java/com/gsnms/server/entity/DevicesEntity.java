package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.CustomOidResponseDTO;
import com.gsnms.server.dto.DeviceInterfaceResponseDTO;
import com.gsnms.server.dto.PIUResponseDTO;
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

    private String previousOsVersion;

    private String osVersion;

    private String username;

    private String password;

    private String status;

    private List<DeviceInterfaceResponseDTO> interfaces;

    private Object lldp;

    private String interfaceResult;

    private List<PIUResponseDTO> piuResult;

    private Boolean isPIU;

    private String pingTime;

    private String systemInfo;

    private String softwareVersion;

    private Set<String> customGraphFieldList;

    private List<CustomOidResponseDTO> customOidFieldList;

}