package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SflowStatListDTO {

    private String interfaceId;
    private String deviceId;
    private Boolean isUpdate;

    @JsonProperty(value = "Package Sequence")
    private Object package_sequence;

    @JsonProperty(value = "Package Sequence Counter")
    private Object package_sequence_counter;

    @JsonProperty(value = "Package Sequence Flow")
    private Object package_sequence_flow;

    @JsonProperty(value = "Sflow Append Queue Failed")
    private Object sflow_append_queue_failed;

    @JsonProperty(value = "Sflow Buffer Create")
    private Object sflow_buffer_create;

    @JsonProperty(value = "Sflow Buffer Delete")
    private Object sflow_buffer_delete;

    @JsonProperty(value = "Sflow Counters Sample Send")
    private Object sflow_counters_sample_send;

    @JsonProperty(value = "Sflow Flow Sample Send")
    private Object sflow_flow_sample_send;


    public SflowStatListDTO(Map<String, Object> dynamicValue) {

        this.package_sequence = dynamicValue.getOrDefault("package_sequence", "0");
        this.package_sequence_counter = dynamicValue.getOrDefault("package_sequence_counter", "0");
        this.package_sequence_flow = dynamicValue.getOrDefault("package_sequence_flow", "0");
        this.sflow_append_queue_failed = dynamicValue.getOrDefault("sflow_append_queue_failed", "0");
        this.sflow_buffer_create = dynamicValue.getOrDefault("sflow_buffer_create", "0");
        this.sflow_buffer_delete = dynamicValue.getOrDefault("sflow_buffer_delete", "0");
        this.sflow_counters_sample_send = dynamicValue.getOrDefault("sflow_counters_sample_send", "0");
        this.sflow_flow_sample_send = dynamicValue.getOrDefault("sflow_flow_sample_send", "0");
    }


   /* public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {

        Map<String, String> attrMapping = new HashMap<>();
        attrMapping.put("Package Sequence", "package_sequence");
        attrMapping.put("Package Sequence Counter", "package_sequence_counter");
        attrMapping.put("Package Sequence Flow", "package_sequence_flow");
        attrMapping.put("Sflow Append Queue Failed", "sflow_append_queue_failed");
        attrMapping.put("Sflow Buffer Create", "sflow_buffer_create");
        attrMapping.put("Sflow Buffer Delete", "sflow_buffer_delete");
        attrMapping.put("Sflow Counters Sample Send", "sflow_counters_sample_send");
        attrMapping.put("Sflow Flow Sample Send", "sflow_flow_sample_send");

        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String attributeName = entry.getValue();
            switch (attributeName) {
                case "package_sequence":
                    map.put(attributeName, this.package_sequence);
                    break;
                case "package_sequence_counter":
                    map.put(attributeName, this.package_sequence_counter);
                    break;
                case "package_sequence_flow":
                    map.put(attributeName, this.package_sequence_flow);
                    break;
                case "sflow_append_queue_failed":
                    map.put(attributeName, this.sflow_append_queue_failed);
                    break;
                case "sflow_buffer_create":
                    map.put(attributeName, this.sflow_buffer_create);
                    break;
                case "sflow_buffer_delete":
                    map.put(attributeName, this.sflow_buffer_delete);
                    break;
                case "sflow_counters_sample_send":
                    map.put(attributeName, this.sflow_counters_sample_send);
                    break;
                case "sflow_flow_sample_send":
                    map.put(attributeName, this.sflow_flow_sample_send);
                    break;
            }
        }
        Map<String, Object> combinedMap = new HashMap<>(map);
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String attrName = entry.getKey();
            Object value = entry.getValue();

            if (attrMapping.containsKey(attrName)) {
                String actualFieldName = attrMapping.get(attrName);
                combinedMap.put(actualFieldName, value);
                map.put(actualFieldName, value);
                System.out.println("Set dynamic attributes combinedMap: " + combinedMap);
            }
        }

        System.out.println("Final Map after setting dynamic attributes: " + combinedMap);
        return combinedMap;


    }*/

    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {

        Map<String, String> attrMapping = new HashMap<>();
        attrMapping.put("Package Sequence", "package_sequence");
        attrMapping.put("Package Sequence Counter", "package_sequence_counter");
        attrMapping.put("Package Sequence Flow", "package_sequence_flow");
        attrMapping.put("Sflow Append Queue Failed", "sflow_append_queue_failed");
        attrMapping.put("Sflow Buffer Create", "sflow_buffer_create");
        attrMapping.put("Sflow Buffer Delete", "sflow_buffer_delete");
        attrMapping.put("Sflow Counters Sample Send", "sflow_counters_sample_send");
        attrMapping.put("Sflow Flow Sample Send", "sflow_flow_sample_send");

        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String attributeName = entry.getValue();
            Object attributeValue = null;

            // Check attribute and assign its value based on the field name
            switch (attributeName) {
                case "package_sequence":
                    attributeValue = this.package_sequence;
                    break;
                case "package_sequence_counter":
                    attributeValue = this.package_sequence_counter;
                    break;
                case "package_sequence_flow":
                    attributeValue = this.package_sequence_flow;
                    break;
                case "sflow_append_queue_failed":
                    attributeValue = this.sflow_append_queue_failed;
                    break;
                case "sflow_buffer_create":
                    attributeValue = this.sflow_buffer_create;
                    break;
                case "sflow_buffer_delete":
                    attributeValue = this.sflow_buffer_delete;
                    break;
                case "sflow_counters_sample_send":
                    attributeValue = this.sflow_counters_sample_send;
                    break;
                case "sflow_flow_sample_send":
                    attributeValue = this.sflow_flow_sample_send;
                    break;
            }

            // Only add to map if the attribute value is not null
            if (attributeValue != null) {
                map.put(attributeName, attributeValue);
            }
        }

        Map<String, Object> combinedMap = new HashMap<>(map);
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String attrName = entry.getKey();
            Object value = entry.getValue();

            if (attrMapping.containsKey(attrName) && value != null) {
                String actualFieldName = attrMapping.get(attrName);
                combinedMap.put(actualFieldName, value);
                map.put(actualFieldName, value);
                System.out.println("Set dynamic attributes combinedMap: " + combinedMap);
            }
        }

        System.out.println("Final Map after setting dynamic attributes: " + combinedMap);
        return combinedMap;
    }

}
