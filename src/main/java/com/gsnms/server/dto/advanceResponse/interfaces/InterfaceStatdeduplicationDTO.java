package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import org.json.JSONObject;

import java.util.Map;

public class InterfaceStatdeduplicationDTO {

    @JsonProperty(value = "Delete Timer")
    private String delete_timer;

    @JsonProperty(value = "Delete Timer Group")
    private String delete_timer_group;

    @JsonProperty(value = "Input Pkt")
    private String input_pkt;

    @JsonProperty(value = "Same Pkt")
    private String same_pkt;

    @JsonProperty(value = "Submit Timer")
    private String submit_timer;

    @JsonProperty(value = "Submit Timer Group")
    private String submit_timer_group;

    @JsonProperty(value = "Submit Timer Group Fail")
    private String submit_timer_group_fail;

    public InterfaceStatdeduplicationDTO(Map<String, Object> statObj) {
        this.delete_timer = getStringFromMap(statObj, "delete_timer");
        this.delete_timer_group = getStringFromMap(statObj, "deleteTimerGroup");
        this.input_pkt = getStringFromMap(statObj, "inputPkt");
        this.same_pkt = getStringFromMap(statObj, "samePkt");
        this.submit_timer = getStringFromMap(statObj, "submitTimer");
        this.submit_timer_group = getStringFromMap(statObj, "submitTimerGroup");
        this.submit_timer_group_fail = getStringFromMap(statObj, "submitTimerGroupFail");

    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
    }

}
