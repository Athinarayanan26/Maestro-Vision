package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class ActionConfigTunnelGreEncapsDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Gre Destination Mac")
    private String gre_dmac;

    @JsonProperty(value = "Gre Destination Ip")
    private String gre_dip ;

    @JsonProperty(value = "Gre Dscp")
    private Object gre_dscp;

    public ActionConfigTunnelGreEncapsDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", 0);
        this.gre_dmac = obj.getOrDefault("gre_dmac", "").toString();
        this.gre_dip = obj.getOrDefault("gre_dip", "").toString();
        this.gre_dscp = obj.getOrDefault("gre_dscp", 0);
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
            if (key.equals("Gre Destination Mac")) {
                //System.out.println("gre_dmac");
                resultMap.put("gre_dmac", value);
            }
            if (key.equals("Gre Destination Ip")) {
                //System.out.println("gre_dip");
                resultMap.put("gre_dip", value);
            }

            if (key.equals("Gre Dscp")) {
                //System.out.println("gre_dscp");
                resultMap.put("gre_dscp", value);
            }

        }
        //System.out.println("Result Map: " + resultMap);
        return resultMap;

    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.gre_dmac  != null) map.put("gre_dmac", this.gre_dmac);
        if (this.gre_dip  != null) map.put("gre_dip", this.gre_dip);
        if (this.gre_dscp != null) map.put("gre_dscp", this.gre_dscp);
        return map;
    }
}
