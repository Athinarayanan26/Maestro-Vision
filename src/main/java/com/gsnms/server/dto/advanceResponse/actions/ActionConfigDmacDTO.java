package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class ActionConfigDmacDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "hash_modulus")
    private Object hashModulus;

    @JsonProperty(value = "ip_len")
    private Object ipLen;

    @JsonProperty(value = "fill_zero_enable")
    private Object fillZeroEnable;
    public ActionConfigDmacDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", "");
        this.hashModulus = obj.getOrDefault("hash_modulus", "");
        this.ipLen = obj.getOrDefault("ip_len", "");
        this.fillZeroEnable = obj.getOrDefault("fill_zero_enable", "");
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        System.out.println("dynamicAttributesvalue encap: " + dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value" + key + "," + value);

            // Split the key if necessary and map the corresponding value
            if (key.equals("Switch")) {
                System.out.println("switchfield");
                resultMap.put("switch", value);
            }
            if (key.equals("Hash Modulus")) {
                System.out.println("hash_modulus");
                resultMap.put("hash_modulus", value);
            }
            if (key.equals("Ip Len")) {
                System.out.println("ip_len");
                resultMap.put("ip_len", value);
            }

            if (key.equals("Fill Zero Enable")) {
                System.out.println("fill_zero_enable");
                resultMap.put("fill_zero_enable", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
}
