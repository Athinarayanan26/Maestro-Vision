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

    @JsonProperty(value = "vxlanDmac")
    private String vxlan_dmac;

    @JsonProperty(value = "vxlanDip")
    private String vxlan_dip ;

    @JsonProperty(value = "vxlanDport")
    private String vxlan_dport ;

    @JsonProperty(value = "vxlanVni")
    private Object vxlan_vni;

    @JsonProperty(value = "vxlanDscp")
    private Object vxlan_dscp;

    public ActionConfigVxlanDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.vxlan_dmac = obj.containsKey("vxlanDmac") ? advanceCommonUtils.convertToString(obj.get("vxlanDmac")) : "";
        this.vxlan_dip = obj.containsKey("vxlanDip") ? advanceCommonUtils.convertToString(obj.get("vxlanDip")) : "";
        this.vxlan_dport = obj.containsKey("vxlanDport") ? advanceCommonUtils.convertToString(obj.get("vxlanDport")) : "";
        this.vxlan_vni = obj.getOrDefault("vxlan_vni", "");
        this.vxlan_dscp = obj.getOrDefault("vxlan_dscp", "");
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
            if (key.equals("VxlanDmac")) {
                System.out.println("vxlan_dmac");
                resultMap.put("vxlan_dmac", value);
            } else if (key.equals("vxlanDip")) {
                resultMap.put("vxlan_dip", value);
            }else if (key.equals("VxlanDport")) {
                resultMap.put("vxlan_dport", value);
            }else if (key.equals("VxlanVni")) {
                resultMap.put("vxlan_vni", value);
            }else if (key.equals("VxlanDscp")) {
                resultMap.put("vxlan_dscp", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;

    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("Switch", this.switchField);
        if (this.vxlan_dmac != null) map.put("vxlanDmac", this.vxlan_dmac);
            if (this.vxlan_dip != null) map.put("vxlanDip", this.vxlan_dip);
        if (this.vxlan_dport != null) map.put("vxlanDport", this.vxlan_dport);
        if (this.vxlan_vni != null) map.put("vxlanVni", this.vxlan_vni);
        if (this.vxlan_dscp != null) map.put("vxlanDscp", this.vxlan_dscp);
        return map;
    }
}
