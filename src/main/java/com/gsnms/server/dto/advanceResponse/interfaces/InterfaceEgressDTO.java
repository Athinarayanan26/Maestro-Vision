package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Map;

@Data
@AllArgsConstructor
public class InterfaceEgressDTO {


    @JsonProperty(value = "Add Vlan Id")
    private String add_vlan_id;

    public InterfaceEgressDTO(Map<String, Object> egressConfig) {
        if (egressConfig != null) {
            this.add_vlan_id = egressConfig.containsKey("add_vlan_id") ? (String) egressConfig.get("add_vlan_id") : "";
        }else{
            this.add_vlan_id="";
        }
    }
}
