package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.apache.logging.log4j.CloseableThreadContext;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class IngressTcpReassConfigDTO {
    @JsonProperty(value = "Inner Enable")
    private Object inner_enable;
    @JsonProperty(value = "Outer Enable")
    private Object outer_enable;

  //  public IngressTcpReassConfigDTO() {}
    public IngressTcpReassConfigDTO(Map<String, Object> dynamicValue) {

        this.inner_enable = dynamicValue.getOrDefault("inner_enable", 0);
        this.outer_enable = dynamicValue.getOrDefault("outer_enable", 0);

    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesValue) {
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesValue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Update the resultMap based on keys
            if (key.equals("Inner Enable")) {
                resultMap.put("inner_enable", value);
            } else if (key.equals("Outer Enable")) {
                resultMap.put("outer_enable", value);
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
                case "Inner Enable":
                    this.inner_enable = String.valueOf(value);
                    break;
                case "Outer Enable":
                    this.outer_enable = String.valueOf(value);
                    break;
                default:
                    System.out.println("Unknown key: " + key);
            }
        }
    }

    public Object toPutMap() {

        Map<String, Object> map = new HashMap<>();
        if (this.inner_enable != null) {
            map.put("inner_enable", this.inner_enable);
        }

        if (this.outer_enable != null) {
            map.put("outer_enable", this.outer_enable);
        }
        return map;
    }
}
