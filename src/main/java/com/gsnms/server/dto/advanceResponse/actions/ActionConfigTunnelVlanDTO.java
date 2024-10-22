package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class ActionConfigTunnelVlanDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "vlan_layes")
    private Object vlanLayes;
    public ActionConfigTunnelVlanDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", "");
        this.vlanLayes = obj.getOrDefault("vlan_layes", "");
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        System.out.println("dynamicAttributesvalue encap: " + dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value" + key + "," + value);

            // Split the key if necessary and map the corresponding value
            if (key.equals("Switch")) {
                System.out.println("switchfield");
                resultMap.put("switch", value);
            }
            if (key.equals("Vlan Layes")) {
                System.out.println("vlan_layes");
                resultMap.put("vlan_layes", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;


    }
}
