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
public class ActionConfigVlanListDTO {

    @JsonProperty(value = "Switch")
    private Object switchField;  // Using switchField to avoid conflict with the 'switch' keyword

    @JsonProperty(value = "Vlan Load Balance Mode")
    private String vlan_load_balance_mode;

    @JsonProperty(value = "Load Balance Weight")
    private String load_balance_weight;

    @JsonProperty(value = "Vlans")
    private Object vlans;

    public ActionConfigVlanListDTO(Map<String, Object> stringObjectMap) {

        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        this.switchField = stringObjectMap.getOrDefault("switch", "");

        this.vlan_load_balance_mode = stringObjectMap.containsKey("vlan_load_balance_mode") ?
                advanceCommonUtils.convertToString(stringObjectMap.get("vlan_load_balance_mode")) : "";

        this.load_balance_weight = stringObjectMap.containsKey("load_balance_weight") ?
                advanceCommonUtils.convertToString(stringObjectMap.get("load_balance_weight")) : "";

        this.vlans = stringObjectMap.getOrDefault("switch", "");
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
            if (key.equals("Vlan Load Balance Mode")) {
                System.out.println("vlan_load_balance_mode");
                resultMap.put("vlan_load_balance_mode", value);
            } else if (key.equals("Load Balance Weight")) {
                resultMap.put("load_balance_weight", value);
            } else if (key.equals("Vlans")) {
                resultMap.put("vlans", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.vlan_load_balance_mode != null) map.put("vlan_load_balance_mode", this.vlan_load_balance_mode);
        if (this.load_balance_weight != null) map.put("load_balance_weight", this.load_balance_weight);
        if (this.vlans != null) map.put("vlans", this.vlans);
        return map;
    }
}
