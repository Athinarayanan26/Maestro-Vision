package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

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

}
