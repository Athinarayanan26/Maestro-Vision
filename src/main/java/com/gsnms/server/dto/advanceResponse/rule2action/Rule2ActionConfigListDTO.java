package com.gsnms.server.dto.advanceResponse.rule2action;


import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceTcpEncapConfigDTO;

import java.util.Map;

public class Rule2ActionConfigListDTO {

    @JsonProperty(value = "Ingress Config")
    private Object ingress_config;

    public Rule2ActionConfigListDTO(Map<String, Object> dynamicValue) {
        Map<String, Object> ingressConfig = (Map<String, Object>) dynamicValue.get("ingress_config");
        this.ingress_config = new Rule2ActionIngressConfigDTO(ingressConfig);

    }
}
