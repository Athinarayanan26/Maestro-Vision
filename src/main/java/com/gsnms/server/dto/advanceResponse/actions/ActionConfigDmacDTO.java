package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ActionConfigDmacDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Hash Modulus")
    private Object hash_modulus;

    @JsonProperty(value = "Ip Length")
    private Object ip_len;

    @JsonProperty(value = "Fill Zero Enable")
    private Object fill_zero_enable;

    public ActionConfigDmacDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", 0);
        this.hash_modulus = obj.getOrDefault("hash_modulus", null);
        this.ip_len = obj.getOrDefault("ip_len", null);
        this.fill_zero_enable  = obj.getOrDefault("fill_zero_enable", null);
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
            if (key.equals("Hash Modulus")) {
                //System.out.println("hash_modulus");
                resultMap.put("hash_modulus", value);
            }
            if (key.equals("Ip Length")) {
                //System.out.println("ip_len");
                resultMap.put("ip_len", value);
            }

            if (key.equals("Fill Zero Enable")) {
                //System.out.println("fill_zero_enable");
                resultMap.put("fill_zero_enable", value);
            }

        }
        //System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.hash_modulus != null) map.put("hash_modulus", this.hash_modulus);
        if (this.ip_len  != null) map.put("ip_len", this.ip_len);
        if (this.fill_zero_enable != null) map.put("fill_zero_enable", this.fill_zero_enable);
        return map;
    }
}
