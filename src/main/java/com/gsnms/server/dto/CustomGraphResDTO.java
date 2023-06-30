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

    private List<CustomOidResponseDTO> customOidFieldResponse;

    public CustomGraphResDTO(String deviceId, Set<String> customGraphFieldList) {
        this.deviceId = deviceId;
        this.customGraphFieldList = customGraphFieldList;
    }

//    public CustomGraphResDTO(String deviceId, List<CustomOidResponseDTO> customOidFieldList) {
//        this.deviceId = deviceId;
//        this.customOidFieldList = customOidFieldList;
//        this.customOidResponseDTOS = ;
//
//    }

    public CustomGraphResDTO(String deviceId, List<CustomOidResponseDTO> customOidFieldList, List<CustomOidResponseDTO> customOidFieldList1) {
        this.deviceId = deviceId;
        this.customOidFieldList = customOidFieldList;
        this.customOidFieldResponse = customOidFieldList1;
    }
}
