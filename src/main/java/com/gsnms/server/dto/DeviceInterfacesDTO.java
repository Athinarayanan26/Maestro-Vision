package com.gsnms.server.dto;

import lombok.Data;

import java.util.Set;

@Data
public class DeviceInterfacesDTO {

    private String deviceId;

    private Set<String> customGraphList;

    private Set<String> deletedFieldList;

    private String name;

    private String oid;
}
