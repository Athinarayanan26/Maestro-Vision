package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.scheduler.dto.PIUResponseDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.List;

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

    private Object interfaces;

    private Object lldp;
    
    private String interfaceResult;
    
    private List<PIUResponseDTO> piuResult;
    
    private Boolean isPIU;

    private String pingTime;

    private Object systemInfo;

    private Object fanList;

    private String softwareVersion;

    private Object psuList;

    private Object piuList;

    private Object transceiverList;

}