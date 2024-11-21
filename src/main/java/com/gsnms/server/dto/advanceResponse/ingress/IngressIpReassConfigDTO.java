package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class IngressIpReassConfigDTO {
    @JsonProperty(value = "Ip Reass Cosourcing Drop")
    private String ip_reass_cosourcing_drop;
    @JsonProperty(value = "Ip Reass Output Enable")
    private String ip_reass_output_enable;
    @JsonProperty(value = "Ip Reass Layers")
    private String ip_reass_layers;

   // public IngressIpReassConfigDTO() {}

    @JsonCreator
    public IngressIpReassConfigDTO(Map<String, Object> jsonObject) {
        this.ip_reass_cosourcing_drop = getStringFromMap(jsonObject, "ip_reass_cosourcing_drop");
        this.ip_reass_output_enable = getStringFromMap(jsonObject, "ip_reass_output_enable");
        this.ip_reass_layers = getStringFromMap(jsonObject, "ip_reass_layers");
    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        System.out.println("ip reass sowmi"+dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value: " + key + ", " + value);
            if (key.equals("Ip Reass Cosourcing Drop")) {
                System.out.println("ip_reass_cosourcing_drop");
                resultMap.put("ip_reass_cosourcing_drop", value);
            } else if (key.equals("Ip Reass Output Enable")) {
                System.out.println("ip_reass_output_enable");
                resultMap.put("ip_reass_output_enable", value);
            } else if (key.equals("Ip Reass Layers")) {
                System.out.println("ip_reass_layers");
                resultMap.put("ip_reass_layers", value);
            }
        }
        return resultMap;
    }

    public void put(String key, String value) {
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


    public Object toPutMap() {
        Map<String, Object> map = new HashMap<>();

        //   if (this.ip_reass_cosourcing_drop != null) {
        map.put("ip_reass_cosourcing_drop", this.ip_reass_cosourcing_drop);
        // }

        if (this.ip_reass_output_enable != null) {
            map.put("ip_reass_output_enable", this.ip_reass_output_enable);
        }

        if (this.ip_reass_layers != null) {
            map.put("ip_reass_layers", this.ip_reass_layers);
        }

        return map;


    }
}
