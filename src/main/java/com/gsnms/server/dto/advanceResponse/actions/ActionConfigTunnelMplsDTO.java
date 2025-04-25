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
public class ActionConfigTunnelMplsDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Mpls Layers")
    private Object mpls_layers;
    public ActionConfigTunnelMplsDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", 0);
        this.mpls_layers = obj.getOrDefault("mpls_layers", null);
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
            } else if (key.equals("Mpls Layers")) {
                //System.out.println("mpls_layers");
                resultMap.put("mpls_layers", value);
            }

        }
        //System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.mpls_layers != null) map.put("mpls_layers", this.mpls_layers);
        return map;
    }

}
