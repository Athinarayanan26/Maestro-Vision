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

public class ActionConfigTunnelVxlanDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Vxlan Layers")
    private Object vxlan_layers;

    public ActionConfigTunnelVxlanDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", 0);
        this.vxlan_layers = obj.getOrDefault("vxlan_layers", null);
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
            } else if (key.equals("Vxlan Layers")) {
                //System.out.println("vxlan_layers");
                resultMap.put("vxlan_layers", value);
            }

        }
        //System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.vxlan_layers != null) map.put("vxlan_layers", this.vxlan_layers);
        return map;
    }
}
