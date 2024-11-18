package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.HashMap;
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

    public Object toPutMap() {

        Map<String, Object> map = new HashMap<>();
        if (this.add_vlan_id != null) {
            map.put("add_vlan_id", this.add_vlan_id);
        }
        return map;
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesValue) {
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesValue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value: " + key + ", " + value);

            // Update the resultMap based on keys
            if (key.equals("Add Vlan Id")) {
                System.out.println("Updating add_vlan_id");
                resultMap.put("add_vlan_id", value);
            }
        }
        return resultMap;
    }
}
