package com.gsnms.server.dto.advanceResponse.elag;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ElagStatListDTO {
    @JsonProperty(value = "In Packets")
    private Object in_packets;

    @JsonProperty(value = "In Bytes")
    private Object in_bytes;

    @JsonProperty(value = "In Bps")
    private Object in_bps;

    @JsonProperty(value = "In Pps")
    private Object in_pps;

    // Constructor to set default values
    public ElagStatListDTO(Map<String, Object> stringObjectMap) {
        this.in_packets = stringObjectMap.getOrDefault("in_packets", "");
        this.in_bytes = stringObjectMap.getOrDefault("in_bytes", "");
        this.in_bps = stringObjectMap.getOrDefault("in_bps", "");
        this.in_pps = stringObjectMap.getOrDefault("in_pps", "");
    }

    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {

        System.out.println("====dynamicAttributes=============" + dynamicAttributes);
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");
        Map<String, String> attrMapping = new HashMap<>();

        attrMapping.put("In Packets", "in_packets");
        attrMapping.put("In Bytes", "in_bytes");
        attrMapping.put("In Bps", "in_bps");
        attrMapping.put("In Pps", "in_pps");

        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String attributeName = entry.getValue();  // The field name
            switch (attributeName) {
                case "in_packets":
                    map.put(attributeName, this.in_packets);
                    break;
                case "in_bytes":
                    map.put(attributeName, this.in_bytes);
                    break;
                case "in_bps":
                    map.put(attributeName, this.in_bps);
                    break;
                case "in_pps":
                    map.put(attributeName, this.in_pps);
                    break;
            }
        }
        Map<String, Object> combinedMap = new HashMap<>();
        // Check if the dynamicAttributes map contains any of the attribute names
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String attr_name = entry.getKey();
            Object value = entry.getValue();

            if (attrMapping.containsKey(attr_name)) {
                String actualFieldName = attrMapping.get(attr_name);
                System.out.println("=====actualFieldName====" + actualFieldName + "," + value);
                combinedMap.put(actualFieldName, value);
                map.put(actualFieldName, value);

                System.out.println("Set dynamic attributes combinedMap: " + combinedMap);
                return combinedMap;
            }
        }

        System.out.println("====mapaeeeeeeeeeee=====" + map);
        System.out.println("Set dynamic attributes: " + dynamicAttributes);
        return combinedMap;
    }
}
