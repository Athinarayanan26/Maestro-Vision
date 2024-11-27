package com.gsnms.server.dto.advanceResponse.rule2action;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class Rule2ActionIngressConfigDTO {


    @JsonProperty(value = "Rule To Action")
    private Object rule_to_action;

    public Rule2ActionIngressConfigDTO(Map<String, Object> dynamicValue) {
        this.rule_to_action = dynamicValue.getOrDefault("rule_to_action", "");


    }
}
