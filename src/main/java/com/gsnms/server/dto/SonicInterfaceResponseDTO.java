package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicInterfaceResponseDTO {

    private String name;

    private String alias;

    private String index;

    private String lanes;

    private String mtu;

    private String speed;

    private String autoneg;

    private String description;

    private String operationStatus;

    private String adminStatus;

    private CounterDTO counters;

}