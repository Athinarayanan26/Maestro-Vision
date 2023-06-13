package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.scheduler.dto.DeviceInterfaceDTO;
import com.gsnms.scheduler.dto.LldpDTO;
import com.gsnms.scheduler.dto.SystemProcessDTO;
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

    private List<DeviceInterfaceDTO> interfaces;

    private List<LldpDTO> lldp;

   // private String interfaceResult;

    private List<PIUResponseDTO> piuResult;

    private List<SystemProcessDTO> systemInfo;

    private Boolean isPIU;

    private String pingTime;

    private String softwareVersion;


}