package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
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

    private String description;

    @JsonProperty("oper_status")
    private String operationStatus;

    @JsonProperty("admin_status")
    private String adminStatus;

    private SonicCounterDTO counters;

//    public SonicInterfaceResponseDTO(JSONObject interfaceObj) {
//        this.name = interfaceObj.has("name") ? interfaceObj.getString("name") : "";
//        this.alias = interfaceObj.has("alias") ? interfaceObj.getString("alias") : "";
//        this.index = interfaceObj.has("index") ? interfaceObj.getString("index") : "";
//        this.lanes = interfaceObj.has("lanes") ? interfaceObj.getString("lanes") : "";
//        this.mtu = interfaceObj.has("mtu") ? interfaceObj.getString("mtu") : "";
//        this.speed = interfaceObj.has("speed") ? interfaceObj.getString("speed") : "";
//        this.operationStatus = interfaceObj.has("oper_status") ? interfaceObj.getString("oper_status") : "";
//        this.adminStatus = interfaceObj.has("admin_status") ? interfaceObj.getString("admin_status") : "";
//        this.counters = interfaceObj.has("counters") ? new SonicCounterDTO(interfaceObj.getJSONObject("counters")) : null;
//    }
}
