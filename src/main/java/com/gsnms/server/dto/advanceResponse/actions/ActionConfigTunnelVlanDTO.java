package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ActionConfigTunnelVlanDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Vlan Layers")
    private Object vlan_layers;

    public ActionConfigTunnelVlanDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", 0);
        this.vlan_layers = obj.getOrDefault("vlan_layers", null);
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        //System.out.println("dynamicAttributesvalue encap: " + dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            //System.out.println("key & value" + key + "," + value);

            // Split the key if necessary and map the corresponding value
            if (key.equals("Switch")) {
                //System.out.println("switchfield");
                resultMap.put("switch", value);
            }
            if (key.equals("Vlan Layers")) {
                //System.out.println("vlan_layes");
                resultMap.put("vlan_layers", value);
            }

        }
        //System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.vlan_layers  != null) map.put("vlan_layers", this.vlan_layers);
        return map;
    }

}
