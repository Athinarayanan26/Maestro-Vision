package com.gsnms.server.dto.advanceResponse.actions;

import java.util.HashMap;
import java.util.Map;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ActionConfigTenantListDTO {

    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Tenant Vni")
    private Object tenant_vni ;

    @JsonProperty(value = "Tenant Id")
    private Object tenant_id ;

    public ActionConfigTenantListDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", 0);
        this.tenant_vni = obj.getOrDefault("tenant_vni", 0);
        this.tenant_id = obj.getOrDefault("tenant_id", "");
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        //System.out.println("dynamicAttributesvalue encap: " + dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            //System.out.println("key & value" + key + "," + value);

            // Split the key if necessary and map the corresponding value
            if (key.equals("Switch")) {
                //System.out.println("switchfield");
                resultMap.put("switch", value);
            }
            if (key.equals("Tenant Vni")) {
                //System.out.println("sample_output_mode");
                resultMap.put("tenant_vni", value);
            } else if (key.equals("Tenant Id")) {
                resultMap.put("tenant_id", value);
            }

        }
        //System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.tenant_vni != null) map.put("tenant_vni", this.tenant_vni);
        if (this.tenant_id != null) map.put("tenant_id", this.tenant_id);
        return map;
    }
}
