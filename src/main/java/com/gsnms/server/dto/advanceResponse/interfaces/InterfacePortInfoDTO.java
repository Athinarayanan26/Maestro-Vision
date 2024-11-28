package com.gsnms.server.dto.advanceResponse.interfaces;


import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.ingress.*;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfacePortInfoDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String interfaceId;

    @JsonProperty(value = "Duplex")
    private Object duplex;

    @JsonProperty(value = "Link Status")
    private String link_status;

    @JsonProperty(value = "Speed")
    private Object speed;

    @JsonProperty(value = "Mtu")
    private Object mtu;

    public InterfacePortInfoDTO(Map<String, Object> dynamicValue) {
        // Ensure dynamicValue is not null before processing
        if (dynamicValue == null) {
            System.out.println("dynamic null value coming" +dynamicValue);
            dynamicValue = new java.util.HashMap<>(); // Provide a default empty map if null
        }


        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        // Safely access values from dynamicValue
        this.link_status = dynamicValue.containsKey("link_status")
                ? advanceCommonUtils.convertToString(dynamicValue.get("link_status"))
                : "";

        this.duplex = dynamicValue.getOrDefault("duplex", "");

        this.speed = dynamicValue.getOrDefault("speed", "");

        this.mtu = dynamicValue.getOrDefault("mtu", "");
    }
}
