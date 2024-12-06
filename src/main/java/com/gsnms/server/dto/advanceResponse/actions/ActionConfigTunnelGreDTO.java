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

public class ActionConfigTunnelGreDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Remove Tunnel Header Gre Update Crc")
    private Object flag_remove_tunnel_header_gre_update_crc;

    public ActionConfigTunnelGreDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", 0);
        this.flag_remove_tunnel_header_gre_update_crc = obj.getOrDefault("flag_remove_tunnel_header_gre_update_crc", 0);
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
            if (key.equals("Remove Tunnel Header Gre Update Crc")) {
                System.out.println("remove_tunnel_header_gre_update_crc");
                resultMap.put("flag_remove_tunnel_header_gre_update_crc", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.flag_remove_tunnel_header_gre_update_crc != null) map.put("flag_remove_tunnel_header_gre_update_crc", this.flag_remove_tunnel_header_gre_update_crc);
        return map;
    }

}
