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

    @JsonProperty(value = "gre_dmac")
    private String greDmac;

    @JsonProperty(value = "gre_dip")
    private String greDip;

    @JsonProperty(value = "gre_dscp")
    private Object greDscp;
    public ActionConfigTunnelGreEncapsDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.greDmac = obj.containsKey("greDmac") ? advanceCommonUtils.convertToString(obj.get("greDmac")) : "";
        this.greDip = obj.containsKey("greDip") ? advanceCommonUtils.convertToString(obj.get("greDip")) : "";
        this.greDscp = obj.getOrDefault("gre_dscp", "");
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
            if (key.equals("Gre Dmac")) {
                System.out.println("gre_dmac");
                resultMap.put("gre_dmac", value);
            }
            if (key.equals("Gre Dip")) {
                System.out.println("gre_dip");
                resultMap.put("gre_dip", value);
            }

            if (key.equals("Gre Dscp")) {
                System.out.println("gre_dscp");
                resultMap.put("gre_dscp", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;

    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.greDmac != null) map.put("gre_dmac", this.greDmac);
        if (this.greDip != null) map.put("gre_dip", this.greDip);
        if (this.greDscp != null) map.put("gre_dscp", this.greDscp);
        return map;
    }
}
