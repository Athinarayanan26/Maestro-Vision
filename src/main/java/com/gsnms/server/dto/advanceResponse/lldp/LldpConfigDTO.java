package com.gsnms.server.dto.advanceResponse.lldp;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class LldpConfigDTO {

    @JsonProperty(value = "LLDP Switch")
    private Object lldp_switch;

    @JsonProperty(value = "Chassis ID")
    private String chassis_id;

    @JsonProperty(value = "Time Out")
    private Object time_out;

    public LldpConfigDTO(Map<String, Object> stringObjectMap) {
        // Fetch pre_tasks from the map or default to "0" if it's not found
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.chassis_id = stringObjectMap.containsKey("chassis_id") ? advanceCommonUtils.convertToString(stringObjectMap.get("chassis_id")) : "";
        this.lldp_switch = stringObjectMap.getOrDefault("lldp_switch", 0);
        this.time_out = stringObjectMap.getOrDefault("time_out", 2);
    }
}
