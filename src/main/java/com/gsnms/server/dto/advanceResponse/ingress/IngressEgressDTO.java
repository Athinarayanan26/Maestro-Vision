package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class IngressEgressDTO {
    @JsonProperty(value = "Add Vlan Id")
    private String add_vlan_id;

    public IngressEgressDTO(Map<String, Object> egressConfig) {
        if (egressConfig != null) {
            this.add_vlan_id = egressConfig.containsKey("add_vlan_id") ? (String) egressConfig.get("add_vlan_id") : "";
        } else {
            this.add_vlan_id = "";
        }
    }
}
