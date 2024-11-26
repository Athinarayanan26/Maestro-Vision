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
public class ActionConfigCpuListDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;  // Using switchField instead of switch (as switch is a reserved keyword)

        @JsonProperty(value = "Cpu Vlan Interfaces")
    private Object cpu_vlan_interfaces;

    @JsonProperty(value = "Cpu Vlan Load Balance Mode")
    private String cpu_vlan_load_balance_mode;

    @JsonProperty(value = "Cpu Vlan Load Balance Weight")
    private String cpu_vlan_load_balance_weight;

    public ActionConfigCpuListDTO(Map<String, Object> stringObjectMap) {
        if (stringObjectMap == null || stringObjectMap.isEmpty()) {
            System.out.println("vlanObj is empty or null.");
        } else {
            AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
            this.switchField = stringObjectMap.getOrDefault("switch", "");

            this.cpu_vlan_interfaces = stringObjectMap.getOrDefault("cpu_vlan_interfaces", "");

            this.cpu_vlan_load_balance_mode = stringObjectMap.containsKey("cpu_vlan_load_balance_mode") ?
                    advanceCommonUtils.convertToString(stringObjectMap.get("cpu_vlan_load_balance_mode")) : "";

            this.cpu_vlan_load_balance_weight = stringObjectMap.containsKey("cpu_vlan_load_balance_weight") ?
                    advanceCommonUtils.convertToString(stringObjectMap.get("cpu_vlan_load_balance_weight")) : "";
        }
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
            if (key.equals("Cpu Vlan Interfaces")) {
                System.out.println("cpu_vlan_interfaces");
                resultMap.put("cpu_vlan_interfaces", value);
            } else if (key.equals("Cpu Vlan Load Balance Mode")) {
                resultMap.put("cpu_vlan_load_balance_mode", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;  // Return the mapped attributes

    }
    // toMap function with original snake_case field names
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("coming action");
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.cpu_vlan_interfaces != null) map.put("cpu_vlan_interfaces", this.cpu_vlan_interfaces);
        if (this.cpu_vlan_load_balance_mode != null) map.put("cpu_vlan_load_balance_mode", this.cpu_vlan_load_balance_mode);
        if (this.cpu_vlan_load_balance_weight != null) map.put("cpu_vlan_load_balance_weight", this.cpu_vlan_load_balance_weight);
        return map;
    }

}
