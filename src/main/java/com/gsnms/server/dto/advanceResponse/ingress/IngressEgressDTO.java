package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class IngressEgressDTO {
    @JsonProperty(value = "Add Vlan Id")
    private Object add_vlan_id;

    public IngressEgressDTO() {}
    public IngressEgressDTO(Map<String, Object> egressConfig) {
        if (egressConfig != null) {
            this.add_vlan_id = egressConfig.containsKey("add_vlan_id") ? (String) egressConfig.get("add_vlan_id") : 0;
        } else {
            this.add_vlan_id = 0;
        }
    }


    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesValue) {
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesValue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Update the resultMap based on keys
            if (key.equals("Add Vlan Id")) {
                resultMap.put("add_vlan_id", value);
            }
        }
        return resultMap;
    }

    // New put method
    public void put(Map<String, Object> nestedAttributes) {
        for (Map.Entry<String, Object> entry : nestedAttributes.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            // Update the DTO's properties based on the keys
            switch (key) {
                case "Add Vlan Id":
                    this.add_vlan_id = String.valueOf(value);
                    break;
                default:
                    System.out.println("Unknown key: " + key);
            }
        }
    }


    public Object toPutMap() {

        Map<String, Object> map = new HashMap<>();
        if (this.add_vlan_id != null) {
            map.put("add_vlan_id", this.add_vlan_id);
        }
        return map;
    }
}
