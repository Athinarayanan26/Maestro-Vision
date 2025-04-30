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
public class ActionConfigVxlanDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Vxlan Destination Mac")
    private String vxlan_dmac;

    @JsonProperty(value = "Vxlan Destination Ip")
    private String vxlan_dip ;

    @JsonProperty(value = "Vxlan Destination Port")
    private Object vxlan_dport ;

    @JsonProperty(value = "Vxlan Vni")
    private Object vxlan_vni;

    @JsonProperty(value = "Vxlan Dscp")
    private Object vxlan_dscp;

    public ActionConfigVxlanDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", 0);
        this.vxlan_dmac = obj.getOrDefault("vxlan_dmac", "").toString();
        this.vxlan_dip = obj.getOrDefault("vxlan_dip", "").toString();
        this.vxlan_dport = obj.getOrDefault("vxlan_dport", null);
        this.vxlan_vni = obj.getOrDefault("vxlan_vni", 0);
        this.vxlan_dscp = obj.getOrDefault("vxlan_dscp", 0);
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
            if (key.equals("Vxlan Destination Mac")) {
                //System.out.println("vxlan_dmac");
                resultMap.put("vxlan_dmac", value);
            } else if (key.equals("Vxlan Destination Ip")) {
                resultMap.put("vxlan_dip", value);
            }else if (key.equals("Vxlan Destination Port")) {
                resultMap.put("vxlan_dport", value);
            }else if (key.equals("Vxlan Vni")) {
                resultMap.put("vxlan_vni", value);
            }else if (key.equals("Vxlan Dscp")) {
                resultMap.put("vxlan_dscp", value);
            }

        }
        //System.out.println("Result Map: " + resultMap);
        return resultMap;

    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.vxlan_dmac != null) map.put("vxlan_dmac", this.vxlan_dmac);
        if (this.vxlan_dip != null) map.put("vxlan_dip", this.vxlan_dip);
        if (this.vxlan_dport != null) map.put("vxlan_dport", this.vxlan_dport);
        if (this.vxlan_vni != null) map.put("vxlan_vni", this.vxlan_vni);
        if (this.vxlan_dscp != null) map.put("vxlan_dscp", this.vxlan_dscp);
        return map;
    }
}
