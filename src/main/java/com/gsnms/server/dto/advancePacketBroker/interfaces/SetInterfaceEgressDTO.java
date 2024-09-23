package com.gsnms.server.dto.advancePacketBroker.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Map;

@Data
@AllArgsConstructor
public class SetInterfaceEgressDTO {


    @JsonProperty(value = "Add Vlan Id")
    private String add_vlan_id;

    public SetInterfaceEgressDTO(Map<String, Object> egressConfig) {
        if (egressConfig != null) {
            this.add_vlan_id = egressConfig.containsKey("add_vlan_id") ? (String) egressConfig.get("add_vlan_id") : "";
        }else{
            this.add_vlan_id="";
        }
    }
}
