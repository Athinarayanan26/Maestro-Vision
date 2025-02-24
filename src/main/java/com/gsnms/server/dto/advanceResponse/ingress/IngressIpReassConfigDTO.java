package com.gsnms.server.dto.advanceResponse.ingress;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
public class IngressIpReassConfigDTO {
    @JsonProperty(value = "Ip Reass Cosourcing Drop")
    private Object ip_reass_cosourcing_drop;
    @JsonProperty(value = "Ip Reass Output Enable")
    private Object ip_reass_output_enable;
    @JsonProperty(value = "Ip Reass Layers")
    private Object ip_reass_layers;

    public IngressIpReassConfigDTO(Map<String, Object> jsonObject) {
        this.ip_reass_cosourcing_drop = jsonObject.getOrDefault("ip_reass_cosourcing_drop", 0);
        this.ip_reass_output_enable = jsonObject.getOrDefault("ip_reass_output_enable", 0);
        this.ip_reass_layers = jsonObject.getOrDefault("ip_reass_layers", 0);
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        Map<String, Object> resultMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            switch (key) {
                case "Ip Reass Cosourcing Drop":
                    resultMap.put("ip_reass_cosourcing_drop", value);
                    break;
                case "Ip Reass Output Enable":
                    resultMap.put("ip_reass_output_enable", value);
                    break;
                case "Ip Reass Layers":
                    resultMap.put("ip_reass_layers", value);
                    break;
            }
        }
        return resultMap;
    }

    public void put(Map<String, Object> nestedAttributes) {
        for (Map.Entry<String, Object> entry : nestedAttributes.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            switch (key) {
                case "Ip Reass Cosourcing Drop":
                    this.ip_reass_cosourcing_drop = value;
                    break;
                case "Ip Reass Output Enable":
                    this.ip_reass_output_enable = value;
                    break;
                case "Ip Reass Layers":
                    this.ip_reass_layers = value;
                    break;
                default:
                    System.out.println("Unknown key: " + key);
            }
        }
    }

    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.ip_reass_cosourcing_drop != null) {
            map.put("ip_reass_cosourcing_drop", this.ip_reass_cosourcing_drop);
        }
        if (this.ip_reass_output_enable != null) {
            map.put("ip_reass_output_enable", this.ip_reass_output_enable);
        }
        if (this.ip_reass_layers != null) {
            map.put("ip_reass_layers", this.ip_reass_layers);
        }
        return map;
    }
}
