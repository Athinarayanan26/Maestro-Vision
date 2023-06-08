package com.gsnms.server.dto;

import lombok.Data;

import java.util.List;
import java.util.Set;

@Data
public class DeviceInterfaceDTO {

    private String deviceId;

    private Set<String> customGraphList;

    private Set<String> deletedFieldList;

    private List<CustomOidResponseDTO> customOidList;
}
