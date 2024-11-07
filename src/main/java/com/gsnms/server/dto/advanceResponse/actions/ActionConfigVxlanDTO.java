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

    @JsonProperty(value = "vxlan_dmac")
    private String vxlanDmac;

    @JsonProperty(value = "vxlan_dip")
    private String vxlanDip;

    @JsonProperty(value = "vxlan_dport")
    private String vxlanDport;

    @JsonProperty(value = "vxlan_vni")
    private Object vxlanVni;

    @JsonProperty(value = "vxlan_dscp")
    private Object vxlanDscp;

    public ActionConfigVxlanDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.vxlanDmac = obj.containsKey("vxlanDmac") ? advanceCommonUtils.convertToString(obj.get("vxlanDmac")) : "";
        this.vxlanDip = obj.containsKey("vxlanDip") ? advanceCommonUtils.convertToString(obj.get("vxlanDip")) : "";
        this.vxlanDport = obj.containsKey("vxlanDport") ? advanceCommonUtils.convertToString(obj.get("vxlanDport")) : "";
        this.vxlanVni = obj.getOrDefault("vxlan_vni", "");
        this.vxlanDscp = obj.getOrDefault("vxlan_dscp", "");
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
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.vxlanDmac != null) map.put("vxlan_dmac", this.vxlanDmac);
        if (this.vxlanDip != null) map.put("vxlan_dip", this.vxlanDip);
        if (this.vxlanDport != null) map.put("vxlan_dport", this.vxlanDport);
        if (this.vxlanVni != null) map.put("vxlan_vni", this.vxlanVni);
        if (this.vxlanDscp != null) map.put("vxlan_dscp", this.vxlanDscp);
        return map;
    }
}
