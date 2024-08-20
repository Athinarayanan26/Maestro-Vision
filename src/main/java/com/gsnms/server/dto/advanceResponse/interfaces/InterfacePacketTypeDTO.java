package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import org.json.JSONObject;

import java.util.Map;

public class InterfacePacketTypeDTO {


    @JsonProperty(value = "Gre")
    private String gre;
    @JsonProperty(value = "Mpls")
    private String mpls;
    @JsonProperty(value = "VLAN")
    private String vlan;
    @JsonProperty(value = "VXLAN")
    private String vxlan;

    public InterfacePacketTypeDTO(Map<String, Object> typeObj) {
        this.gre = typeObj.containsKey("gre") ? String.valueOf(typeObj.get("gre")) : "0";
        this.mpls = typeObj.containsKey("mpls") ? String.valueOf(typeObj.get("mpls")) : "0";
        this.vlan = typeObj.containsKey("vlan") ? String.valueOf(typeObj.get("vlan")) : "0";
        this.vxlan = typeObj.containsKey("vxlan") ? String.valueOf(typeObj.get("vxlan")) : "0";
    }



}
