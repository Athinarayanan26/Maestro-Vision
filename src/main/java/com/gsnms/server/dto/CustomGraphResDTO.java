package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Set;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CustomGraphResDTO {

    private String deviceId;

    private Set<String> customGraphFieldList;

    private List<CustomOidResponseDTO> customOidFieldList;

//    public CustomGraphResDTO(String deviceId, Set<String> customGraphFieldList) {
//        this.deviceId = deviceId;
//        this.customGraphFieldList = customGraphFieldList;
//        this.customOidFieldList =
//    }

    public CustomGraphResDTO(String deviceId, List<CustomOidResponseDTO> customOidFieldList) {
        this.deviceId = deviceId;
        this.customOidFieldList = customOidFieldList;
    }
}
