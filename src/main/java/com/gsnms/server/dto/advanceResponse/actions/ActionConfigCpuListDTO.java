package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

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
}
