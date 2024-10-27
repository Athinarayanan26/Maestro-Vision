package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class IngressDeduplicationStatDTO {
    @JsonProperty(value = "Same Pkt")
    private Object same_pkt;

    @JsonProperty(value = "Input Pkt")
    private Object input_pkt;

    public IngressDeduplicationStatDTO(Map<String, Object> deduplicationStat) {
        this.same_pkt = deduplicationStat.getOrDefault("same_pkt", "");
        this.input_pkt = deduplicationStat.getOrDefault("input_pkt", "");

    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {

        Map<String, Object> resultMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value" + key + "," + value);
            //    System.out.println("valueeeeeeedynamicAttributes"+dynamicAttributes);
            resultMap = new HashMap<>();
            if (key.equals("Same Pkt")) {
                System.out.println("same_pkt");
                resultMap.put("same_pkt", value);
            } else if (key.equals("Input Pkt")) {
                System.out.println("input_pkt");
                resultMap.put("input_pkt", value);
            }
        }
        System.out.println("mapping resut"+resultMap);
        return resultMap;
    }
}