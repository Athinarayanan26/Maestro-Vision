package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SflowConfigInterfaceDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String interfaceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Sflow Counters Enable")
    private Object sflow_counters_enable;

    @JsonProperty(value = "Sflow Counters Expanded Enable")
    private Object sflow_counters_expanded_enable;

    @JsonProperty(value = "Sflow Counters Interval")
    private Object sflow_counters_interval;

    @JsonProperty(value = "Sflow Flow Enable")
    private Object sflow_flow_enable;

    @JsonProperty(value = "Sflow Flow Expanded Enable")
    private Object sflow_flow_expanded_enable;

    @JsonProperty(value = "Sflow If Counters Enable")
    private Object sflow_if_counters_enable;

    @JsonProperty(value = "Sflow Sample Direction")
    private String sflow_sample_direction;

    @JsonProperty(value = "Sflow Sample Mode")
    private String sflow_sample_mode;

    @JsonProperty(value = "Sflow Sample Rate Max")
    private Object sflow_sample_rate_max;

    @JsonProperty(value = "Sflow Sample Rate Threshold")
    private Object sflow_sample_rate_threshold;

    @JsonProperty(value = "Sflow Sampled Ethernet Enable")
    private Object sflow_sampled_ethernet_enable;

    @JsonProperty(value = "Sflow Sampled IPv4 Enable")
    private Object sflow_sampled_ipv4_enable;

    @JsonProperty(value = "Sflow Sampled IPv6 Enable")
    private Object sflow_sampled_ipv6_enable;

    @JsonProperty(value = "Sflow Sampled Raw Packet Enable")
    private Object sflow_sampled_raw_packet_enable;

    @JsonProperty(value = "Sflow Sampled Record Bytes")
    private Object sflow_sampled_record_bytes;

    public SflowConfigInterfaceDTO(Map<String, Object> dynamicObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.sflow_counters_enable = dynamicObj.getOrDefault("sflow_counters_enable", "0");
        this.sflow_counters_expanded_enable = dynamicObj.getOrDefault("sflow_counters_expanded_enable", "0");
        this.sflow_counters_interval = dynamicObj.getOrDefault("sflow_counters_interval", "120");
        this.sflow_flow_enable = dynamicObj.getOrDefault("sflow_flow_enable", "0");
        this.sflow_flow_expanded_enable = dynamicObj.getOrDefault("sflow_flow_expanded_enable", "0");
        this.sflow_if_counters_enable = dynamicObj.getOrDefault("sflow_if_counters_enable", "0");
        this.sflow_sample_direction = dynamicObj.containsKey("sflow_sample_direction") ?advanceCommonUtils.convertToString(dynamicObj.get("sflow_sample_direction")) : "Sample_node";

        if (sflow_sample_direction instanceof String) {
            String direction = (String) sflow_sample_direction;
            if (isValidDirection(direction)) {
                this.sflow_sample_direction = direction;
            } else {
                this.sflow_sample_direction = ""; // or any other default value
            }
        } else {
            this.sflow_sample_direction = ""; // Default value if not a string or invalid
        }
        this.sflow_sample_mode = dynamicObj.containsKey("sflow_sample_mode") ?advanceCommonUtils.convertToString(dynamicObj.get("sflow_sample_mode")) : "random_sampling";


        if (sflow_sample_mode instanceof String) {
            String mode = (String) sflow_sample_mode;
            if (isValidMode(mode)) {
                this.sflow_sample_mode = mode;
            } else {
                this.sflow_sample_mode = ""; // or any other default value
            }
        } else {
            this.sflow_sample_mode = ""; // Default value if not a string or invalid
        }

        this.sflow_sample_rate_max = dynamicObj.getOrDefault("sflow_sample_rate_max", "100000");
        this.sflow_sample_rate_threshold = dynamicObj.getOrDefault("sflow_sample_rate_threshold", "1000");
        this.sflow_sampled_ethernet_enable = dynamicObj.getOrDefault("sflow_sampled_ethernet_enable", "0");
        this.sflow_sampled_ipv4_enable = dynamicObj.getOrDefault("sflow_sampled_ipv4_enable", "0");
        this.sflow_sampled_ipv6_enable = dynamicObj.getOrDefault("sflow_sampled_ipv6_enable", "0");
        this.sflow_sampled_raw_packet_enable = dynamicObj.getOrDefault("sflow_sampled_raw_packet_enable", "0");
        this.sflow_sampled_record_bytes = dynamicObj.getOrDefault("sflow_sampled_record_bytes", "0");
    }


/*
    public Map<String, Object> SflowConfigInterfaceDTO(String relevantKey, Object value) {
        Map<String, Object> map = new HashMap<>();
        map.put("sflow_counters_enable", this.sflow_counters_enable);
        map.put("sflow_counters_expanded_enable", this.sflow_counters_expanded_enable);
        map.put("sflow_counters_interval", this.sflow_counters_interval);
        map.put("sflow_flow_enable", this.sflow_flow_enable);
        map.put("sflow_flow_expanded_enable", this.sflow_flow_expanded_enable);
        map.put("sflow_if_counters_enable", this.sflow_if_counters_enable);
        map.put("sflow_sample_direction", this.sflow_sample_direction);
        map.put("sflow_sample_rate_max", this.sflow_sample_rate_max);
        map.put("sflow_sample_rate_threshold", this.sflow_sample_rate_threshold);
        map.put("sflow_sampled_ethernet_enable", this.sflow_sampled_ethernet_enable);
        map.put("sflow_sampled_ipv4_enable", this.sflow_sampled_ipv4_enable);
        map.put("sflow_sampled_ipv6_enable", this.sflow_sampled_ipv6_enable);
        map.put("sflow_sampled_raw_packet_enable", this.sflow_sampled_raw_packet_enable);
        map.put("sflow_sampled_record_bytes", this.sflow_sampled_record_bytes);

        return map;

    }
*/

    // public static Map<String, Object> toMaping() {
   /*public static Map<String, Object> toMaping() {
        Map<String, Object> map = new HashMap<>();
          //  System.out.println("======value====="+value);

        map.put("sflow_counters_enable", this.sflow_counters_enable);
        map.put("sflow_counters_expanded_enable", this.sflow_counters_expanded_enable);
        map.put("sflow_counters_interval", this.sflow_counters_interval);
        map.put("sflow_flow_enable", this.sflow_flow_enable);
        map.put("sflow_flow_expanded_enable", this.sflow_flow_expanded_enable);
        map.put("sflow_if_counters_enable", this.sflow_if_counters_enable);
        map.put("sflow_sample_direction", this.sflow_sample_direction);
        map.put("sflow_sample_rate_max", this.sflow_sample_rate_max);
        map.put("sflow_sample_rate_threshold", this.sflow_sample_rate_threshold);
        map.put("sflow_sampled_ethernet_enable", this.sflow_sampled_ethernet_enable);
        map.put("sflow_sampled_ipv4_enable", this.sflow_sampled_ipv4_enable);
        map.put("sflow_sampled_ipv6_enable", this.sflow_sampled_ipv6_enable);
        map.put("sflow_sampled_raw_packet_enable", this.sflow_sampled_raw_packet_enable);
        map.put("sflow_sampled_record_bytes", this.sflow_sampled_record_bytes);

        return map;
    }*/

    /*public SflowConfigInterfaceDTO(String relevantKey, Object value, boolean hasSflowConfig) {
        hasSflowConfig= true;
        Map<String, Object> map = new HashMap<>();
        System.out.println("======this.sflow_counters_enable====="+this.sflow_counters_enable);
        System.out.println("======value====="+value);


        if (value != null) {
            System.out.println("======this.sflow_counters_enable====="+this.sflow_counters_enable);
            System.out.println("======value====="+value);
            map.put("sflow_counters_enable", this.sflow_counters_enable);
        }
        if (this.sflow_counters_expanded_enable != null) {
            map.put("sflow_counters_expanded_enable", this.sflow_counters_expanded_enable);
        }
        if (this.sflow_counters_interval != null) {
            map.put("sflow_counters_interval", this.sflow_counters_interval);
        }
        if (this.sflow_flow_enable != null) {
            map.put("sflow_flow_enable", this.sflow_flow_enable);
        }
        if (this.sflow_flow_expanded_enable != null) {
            map.put("sflow_flow_expanded_enable", this.sflow_flow_expanded_enable);
        }
        if (this.sflow_if_counters_enable != null) {
            map.put("sflow_if_counters_enable", this.sflow_if_counters_enable);
        }
        if (this.sflow_sample_direction != null) {
            map.put("sflow_sample_direction", this.sflow_sample_direction);
        }
        if (this.sflow_sample_rate_max != null) {
            map.put("sflow_sample_rate_max", this.sflow_sample_rate_max);
        }
        if (this.sflow_sample_rate_threshold != null) {
            map.put("sflow_sample_rate_threshold", this.sflow_sample_rate_threshold);
        }
        if (this.sflow_sampled_ethernet_enable != null) {
            map.put("sflow_sampled_ethernet_enable", this.sflow_sampled_ethernet_enable);
        }
        if (this.sflow_sampled_ipv4_enable != null) {
            map.put("sflow_sampled_ipv4_enable", this.sflow_sampled_ipv4_enable);
        }
        if (this.sflow_sampled_ipv6_enable != null) {
            map.put("sflow_sampled_ipv6_enable", this.sflow_sampled_ipv6_enable);
        }
        if (this.sflow_sampled_raw_packet_enable != null) {
            map.put("sflow_sampled_raw_packet_enable", this.sflow_sampled_raw_packet_enable);
        }
        if (this.sflow_sampled_record_bytes != null) {
            map.put("sflow_sampled_record_bytes", this.sflow_sampled_record_bytes);
        }


    }*/
/*
    public Map<String, Object> SflowConfigInterfaceDTO(String relevantKey, Object value) {
        hasSflowConfig= true;
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");
        if (relevantKey.equals("Sflow Counters Enable")) {
            map.put("sflow_counters_enable", value);}

        System.out.println("======this.sflow_counters_enable====="+this.sflow_counters_enable);
        System.out.println("======value====="+value);


        if (value != null) {
            System.out.println("======this.sflow_counters_enable====="+this.sflow_counters_enable);
            System.out.println("======value====="+value);
            map.put("sflow_counters_enable", this.sflow_counters_enable);
        }
        if (this.sflow_counters_expanded_enable != null) {
            map.put("sflow_counters_expanded_enable", this.sflow_counters_expanded_enable);
        }
        if (this.sflow_counters_interval != null) {
            map.put("sflow_counters_interval", this.sflow_counters_interval);
        }
        if (this.sflow_flow_enable != null) {
            map.put("sflow_flow_enable", this.sflow_flow_enable);
        }
        if (this.sflow_flow_expanded_enable != null) {
            map.put("sflow_flow_expanded_enable", this.sflow_flow_expanded_enable);
        }
        if (this.sflow_if_counters_enable != null) {
            map.put("sflow_if_counters_enable", this.sflow_if_counters_enable);
        }
        if (this.sflow_sample_direction != null) {
            map.put("sflow_sample_direction", this.sflow_sample_direction);
        }
        if (this.sflow_sample_rate_max != null) {
            map.put("sflow_sample_rate_max", this.sflow_sample_rate_max);
        }
        if (this.sflow_sample_rate_threshold != null) {
            map.put("sflow_sample_rate_threshold", this.sflow_sample_rate_threshold);
        }
        if (this.sflow_sampled_ethernet_enable != null) {
            map.put("sflow_sampled_ethernet_enable", this.sflow_sampled_ethernet_enable);
        }
        if (this.sflow_sampled_ipv4_enable != null) {
            map.put("sflow_sampled_ipv4_enable", this.sflow_sampled_ipv4_enable);
        }
        if (this.sflow_sampled_ipv6_enable != null) {
            map.put("sflow_sampled_ipv6_enable", this.sflow_sampled_ipv6_enable);
        }
        if (this.sflow_sampled_raw_packet_enable != null) {
            map.put("sflow_sampled_raw_packet_enable", this.sflow_sampled_raw_packet_enable);
        }
        if (this.sflow_sampled_record_bytes != null) {
            map.put("sflow_sampled_record_bytes", this.sflow_sampled_record_bytes);
        }

        return map;
    }


 /*   public Map<String, Object> SflowConfigInterfaceDTO(String relevantKey, Object value) {


        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");
        /*if (relevantKey.equals("Sflow Counters Enable")) {
            map.put("sflow_counters_enable", value);}

        System.out.println("======this.sflow_counters_enable====="+this.sflow_counters_enable);
        System.out.println("======value====="+value);


        if (value != null) {
            System.out.println("======this.sflow_counters_enable====="+this.sflow_counters_enable);
            System.out.println("======value====="+value);
            map.put("sflow_counters_enable", this.sflow_counters_enable);
        }
        if (this.sflow_counters_expanded_enable != null) {
            map.put("sflow_counters_expanded_enable", this.sflow_counters_expanded_enable);
        }
        if (this.sflow_counters_interval != null) {
            map.put("sflow_counters_interval", this.sflow_counters_interval);
        }
        if (this.sflow_flow_enable != null) {
            map.put("sflow_flow_enable", this.sflow_flow_enable);
        }
        if (this.sflow_flow_expanded_enable != null) {
            map.put("sflow_flow_expanded_enable", this.sflow_flow_expanded_enable);
        }
        if (this.sflow_if_counters_enable != null) {
            map.put("sflow_if_counters_enable", this.sflow_if_counters_enable);
        }
        if (this.sflow_sample_direction != null) {
            map.put("sflow_sample_direction", this.sflow_sample_direction);
        }
        if (this.sflow_sample_rate_max != null) {
            map.put("sflow_sample_rate_max", this.sflow_sample_rate_max);
        }
        if (this.sflow_sample_rate_threshold != null) {
            map.put("sflow_sample_rate_threshold", this.sflow_sample_rate_threshold);
        }
        if (this.sflow_sampled_ethernet_enable != null) {
            map.put("sflow_sampled_ethernet_enable", this.sflow_sampled_ethernet_enable);
        }
        if (this.sflow_sampled_ipv4_enable != null) {
            map.put("sflow_sampled_ipv4_enable", this.sflow_sampled_ipv4_enable);
        }
        if (this.sflow_sampled_ipv6_enable != null) {
            map.put("sflow_sampled_ipv6_enable", this.sflow_sampled_ipv6_enable);
        }
        if (this.sflow_sampled_raw_packet_enable != null) {
            map.put("sflow_sampled_raw_packet_enable", this.sflow_sampled_raw_packet_enable);
        }
        if (this.sflow_sampled_record_bytes != null) {
            map.put("sflow_sampled_record_bytes", this.sflow_sampled_record_bytes);
        }

        return map;
    }*/

    /*

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");
        map.put("sflow_counters_enable", this.sflow_counters_enable);
        map.put("sflow_counters_expanded_enable", this.sflow_counters_expanded_enable);
        map.put("sflow_counters_interval", this.sflow_counters_interval);
        map.put("sflow_flow_enable", this.sflow_flow_enable);
        map.put("sflow_flow_expanded_enable", this.sflow_flow_expanded_enable);
        map.put("sflow_if_counters_enable", this.sflow_if_counters_enable);
        map.put("sflow_sample_direction", this.sflow_sample_direction);
        map.put("sflow_sample_rate_max", this.sflow_sample_rate_max);
        map.put("sflow_sample_rate_threshold", this.sflow_sample_rate_threshold);
        map.put("sflow_sampled_ethernet_enable", this.sflow_sampled_ethernet_enable);
        map.put("sflow_sampled_ipv4_enable", this.sflow_sampled_ipv4_enable);
        map.put("sflow_sampled_ipv6_enable", this.sflow_sampled_ipv6_enable);
        map.put("sflow_sampled_raw_packet_enable", this.sflow_sampled_raw_packet_enable);
        map.put("sflow_sampled_record_bytes", this.sflow_sampled_record_bytes);

        return map;

    }*/

    private boolean isValidDirection(String direction) {
        return "sample_none".equals(direction) || "sample_rx".equals(direction) || "sample_rx_tx".equals(direction) || "sample_tx".equals(direction);
    }

    private boolean isValidMode(String mode) {
        return "random_sampling".equals(mode) || "fixed_sampling".equals(mode);
    }

    /*

    public Map<String, Object> setSimpleValue(String attr_name, Object value) {


        System.out.println("====attr_name & value============="+attr_name+","+value);
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");


        map.put("sflow_counters_enable", this.sflow_counters_enable);
        Map<String, String> attrMapping = new HashMap<>();
        attrMapping.put("Sflow Counters Enable","sflow_counters_enable");


        map.put("sflow_counters_expanded_enable", this.sflow_counters_expanded_enable);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Counters Expanded Enable","sflow_counters_expanded_enable");


        map.put("sflow_counters_interval", this.sflow_counters_interval);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Counters Interval","sflow_counters_interval");


        map.put("sflow_flow_enable", this.sflow_flow_enable);
        attrMapping = new HashMap<>();
        attrMapping.put("" +
                "" +
                "" +
                "","sflow_flow_enable");


        map.put("sflow_flow_expanded_enable", this.sflow_flow_expanded_enable);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Flow Expanded Enable","sflow_flow_expanded_enable");

        map.put("sflow_if_counters_enable", this.sflow_if_counters_enable);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow If Counters Enable","sflow_if_counters_enable");


        map.put("sflow_sample_direction", this.sflow_sample_direction);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Sample Direction","sflow_sample_direction");

        map.put("sflow_sample_rate_max", this.sflow_sample_rate_max);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Sample Rate Max","sflow_sample_rate_max");


        map.put("sflow_sample_rate_threshold", this.sflow_sample_rate_threshold);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Sample Rate Threshold","sflow_sample_rate_threshold");


        map.put("sflow_sampled_ethernet_enable", this.sflow_sampled_ethernet_enable);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Sampled Ethernet Enable","sflow_sampled_ethernet_enable");


        map.put("sflow_sampled_ipv4_enable", this.sflow_sampled_ipv4_enable);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Sampled IPv4 Enable","sflow_sampled_ipv4_enable");


        map.put("sflow_sampled_ipv6_enable", this.sflow_sampled_ipv6_enable);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Sampled IPv6 Enable","sflow_sampled_ipv6_enable");


        map.put("sflow_sampled_raw_packet_enable", this.sflow_sampled_raw_packet_enable);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Sampled Raw Packet Enable","sflow_sampled_raw_packet_enable");


        map.put("sflow_sampled_record_bytes", this.sflow_sampled_record_bytes);
        attrMapping = new HashMap<>();
        attrMapping.put("Sflow Sampled Record Bytes","sflow_sampled_record_bytes");

      //  map.put(attr_name, value);

        if (attrMapping.containsKey(attr_name)) {
            String actualFieldName = attrMapping.get(attr_name);
            System.out.println("=====actualFieldName===="+actualFieldName+","+value);
            map.put(actualFieldName, value);
        }




       // return map;

        System.out.println("====map====="+map);
        return map;
    }*/
/*

    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {
        System.out.println("====dynamicAttributes=============" + dynamicAttributes);
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");

        // Define attributes and their corresponding mapping
        Map<String, String> attrMapping = new HashMap<>();
        attrMapping.put("Sflow Counters Enable", "sflow_counters_enable");
        attrMapping.put("Sflow Counters Expanded Enable", "sflow_counters_expanded_enable");
        attrMapping.put("Sflow Counters Interval", "sflow_counters_interval");
        attrMapping.put("Sflow Flow Enable", "sflow_flow_enable");
        attrMapping.put("Sflow Flow Expanded Enable", "sflow_flow_expanded_enable");
        attrMapping.put("Sflow If Counters Enable", "sflow_if_counters_enable");
        attrMapping.put("Sflow Sample Direction", "sflow_sample_direction");
        attrMapping.put("Sflow Sample Rate Max", "sflow_sample_rate_max");
        attrMapping.put("Sflow Sample Rate Threshold", "sflow_sample_rate_threshold");
        attrMapping.put("Sflow Sampled Ethernet Enable", "sflow_sampled_ethernet_enable");
        attrMapping.put("Sflow Sampled IPv4 Enable", "sflow_sampled_ipv4_enable");
        attrMapping.put("Sflow Sampled IPv6 Enable", "sflow_sampled_ipv6_enable");
        attrMapping.put("Sflow Sampled Raw Packet Enable", "sflow_sampled_raw_packet_enable");
        attrMapping.put("Sflow Sampled Record Bytes", "sflow_sampled_record_bytes");

        // Initialize the map with default values using a loop
        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String attributeName = entry.getValue();  // The field name
            switch (attributeName) {
                case "sflow_counters_enable":
                    map.put(attributeName, this.sflow_counters_enable);
                    break;
                case "sflow_counters_expanded_enable":
                    map.put(attributeName, this.sflow_counters_expanded_enable);
                    break;
                case "sflow_counters_interval":
                    map.put(attributeName, this.sflow_counters_interval);
                    break;
                case "sflow_flow_enable":
                    map.put(attributeName, this.sflow_flow_enable);
                    break;
                case "sflow_flow_expanded_enable":
                    map.put(attributeName, this.sflow_flow_expanded_enable);
                    break;
                case "sflow_if_counters_enable":
                    map.put(attributeName, this.sflow_if_counters_enable);
                    break;
                case "sflow_sample_direction":
                    map.put(attributeName, this.sflow_sample_direction);
                    break;
                case "sflow_sample_rate_max":
                    map.put(attributeName, this.sflow_sample_rate_max);
                    break;
                case "sflow_sample_rate_threshold":
                    map.put(attributeName, this.sflow_sample_rate_threshold);
                    break;
                case "sflow_sampled_ethernet_enable":
                    map.put(attributeName, this.sflow_sampled_ethernet_enable);
                    break;
                case "sflow_sampled_ipv4_enable":
                    map.put(attributeName, this.sflow_sampled_ipv4_enable);
                    break;
                case "sflow_sampled_ipv6_enable":
                    map.put(attributeName, this.sflow_sampled_ipv6_enable);
                    break;
                case "sflow_sampled_raw_packet_enable":
                    map.put(attributeName, this.sflow_sampled_raw_packet_enable);
                    break;
                case "sflow_sampled_record_bytes":
                    map.put(attributeName, this.sflow_sampled_record_bytes);
                    break;
            }
        }

        // Check if the dynamicAttributes map contains any of the attribute names
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String attr_name = entry.getKey();
            Object value = entry.getValue();

            if (attrMapping.containsKey(attr_name)) {
                String actualFieldName = attrMapping.get(attr_name);
                System.out.println("=====actualFieldName====" + actualFieldName + "," + value);
                map.put(actualFieldName, value);
                System.out.println("Set dynamic attributes: " + dynamicAttributes);

            }
        }

        System.out.println("====mapaeeeeeeeeeee=====" + map);
        System.out.println("Set dynamic attributes: " + dynamicAttributes);
        return map;
    }*/

    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {

        System.out.println("====dynamicAttributes=============" + dynamicAttributes);
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");

        // Define attributes and their corresponding mapping
        Map<String, String> attrMapping = new HashMap<>();
        attrMapping.put("Sflow Counters Enable", "sflow_counters_enable");
        attrMapping.put("Sflow Counters Expanded Enable", "sflow_counters_expanded_enable");
        attrMapping.put("Sflow Counters Interval", "sflow_counters_interval");
        attrMapping.put("Sflow Flow Enable", "sflow_flow_enable");
        attrMapping.put("Sflow Flow Expanded Enable", "sflow_flow_expanded_enable");
        attrMapping.put("Sflow If Counters Enable", "sflow_if_counters_enable");
        attrMapping.put("Sflow Sample Direction", "sflow_sample_direction");
        attrMapping.put("Sflow Sample Rate Max", "sflow_sample_rate_max");
        attrMapping.put("Sflow Sample Rate Threshold", "sflow_sample_rate_threshold");
        attrMapping.put("Sflow Sampled Ethernet Enable", "sflow_sampled_ethernet_enable");
        attrMapping.put("Sflow Sampled IPv4 Enable", "sflow_sampled_ipv4_enable");
        attrMapping.put("Sflow Sampled IPv6 Enable", "sflow_sampled_ipv6_enable");
        attrMapping.put("Sflow Sampled Raw Packet Enable", "sflow_sampled_raw_packet_enable");
        attrMapping.put("Sflow Sampled Record Bytes", "sflow_sampled_record_bytes");

        // Add the new attribute mapping for "Sflow Flow Drop Enable"
        attrMapping.put("Sflow Flow Drop Enable", "sflow_flow_drop_enable");

        // Initialize the map with default values using a loop
        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String attributeName = entry.getValue();  // The field name
            switch (attributeName) {
                case "sflow_counters_enable":
                    map.put(attributeName, this.sflow_counters_enable);
                    break;
                case "sflow_counters_expanded_enable":
                    map.put(attributeName, this.sflow_counters_expanded_enable);
                    break;
                case "sflow_counters_interval":
                    map.put(attributeName, this.sflow_counters_interval);
                    break;
                case "sflow_flow_enable":
                    map.put(attributeName, this.sflow_flow_enable);
                    break;
                case "sflow_flow_expanded_enable":
                    map.put(attributeName, this.sflow_flow_expanded_enable);
                    break;
                case "sflow_if_counters_enable":
                    map.put(attributeName, this.sflow_if_counters_enable);
                    break;
                case "sflow_sample_direction":
                    map.put(attributeName, this.sflow_sample_direction);
                    break;
                case "sflow_sample_rate_max":
                    map.put(attributeName, this.sflow_sample_rate_max);
                    break;
                case "sflow_sample_rate_threshold":
                    map.put(attributeName, this.sflow_sample_rate_threshold);
                    break;
                case "sflow_sampled_ethernet_enable":
                    map.put(attributeName, this.sflow_sampled_ethernet_enable);
                    break;
                case "sflow_sampled_ipv4_enable":
                    map.put(attributeName, this.sflow_sampled_ipv4_enable);
                    break;
                case "sflow_sampled_ipv6_enable":
                    map.put(attributeName, this.sflow_sampled_ipv6_enable);
                    break;
                case "sflow_sampled_raw_packet_enable":
                    map.put(attributeName, this.sflow_sampled_raw_packet_enable);
                    break;
                case "sflow_sampled_record_bytes":
                    map.put(attributeName, this.sflow_sampled_record_bytes);
                    break;
                // Handle the new case for "sflow_flow_drop_enable"
//                case "sflow_flow_drop_enable":
//                    map.put(attributeName, this.sflow_flow_drop_enable); // Assuming you have this field in your class
//                    break;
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



//correct code

/*
    public Map<String, Object> setSimpleValue(String attr_name, Object value) {
        System.out.println("====attr_name & value=============" + attr_name + "," + value);
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");

        // Define attributes and their corresponding mapping
        Map<String, String> attrMapping = new HashMap<>();
        attrMapping.put("Sflow Counters Enable", "sflow_counters_enable");
        attrMapping.put("Sflow Counters Expanded Enable", "sflow_counters_expanded_enable");
        attrMapping.put("Sflow Counters Interval", "sflow_counters_interval");
        attrMapping.put("Sflow Flow Enable", "sflow_flow_enable");
        attrMapping.put("Sflow Flow Expanded Enable", "sflow_flow_expanded_enable");
        attrMapping.put("Sflow If Counters Enable", "sflow_if_counters_enable");
        attrMapping.put("Sflow Sample Direction", "sflow_sample_direction");
        attrMapping.put("Sflow Sample Rate Max", "sflow_sample_rate_max");
        attrMapping.put("Sflow Sample Rate Threshold", "sflow_sample_rate_threshold");
        attrMapping.put("Sflow Sampled Ethernet Enable", "sflow_sampled_ethernet_enable");
        attrMapping.put("Sflow Sampled IPv4 Enable", "sflow_sampled_ipv4_enable");
        attrMapping.put("Sflow Sampled IPv6 Enable", "sflow_sampled_ipv6_enable");
        attrMapping.put("Sflow Sampled Raw Packet Enable", "sflow_sampled_raw_packet_enable");
        attrMapping.put("Sflow Sampled Record Bytes", "sflow_sampled_record_bytes");

        // Initialize the map with default values using a loop
        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String attributeName = entry.getValue();  // The field name
            switch (attributeName) {
                case "sflow_counters_enable":
                    map.put(attributeName, this.sflow_counters_enable);
                    break;
                case "sflow_counters_expanded_enable":
                    map.put(attributeName, this.sflow_counters_expanded_enable);
                    break;
                case "sflow_counters_interval":
                    map.put(attributeName, this.sflow_counters_interval);
                    break;
                case "sflow_flow_enable":
                    map.put(attributeName, this.sflow_flow_enable);
                    break;
                case "sflow_flow_expanded_enable":
                    map.put(attributeName, this.sflow_flow_expanded_enable);
                    break;
                case "sflow_if_counters_enable":
                    map.put(attributeName, this.sflow_if_counters_enable);
                    break;
                case "sflow_sample_direction":
                    map.put(attributeName, this.sflow_sample_direction);
                    break;
                case "sflow_sample_rate_max":
                    map.put(attributeName, this.sflow_sample_rate_max);
                    break;
                case "sflow_sample_rate_threshold":
                    map.put(attributeName, this.sflow_sample_rate_threshold);
                    break;
                case "sflow_sampled_ethernet_enable":
                    map.put(attributeName, this.sflow_sampled_ethernet_enable);
                    break;
                case "sflow_sampled_ipv4_enable":
                    map.put(attributeName, this.sflow_sampled_ipv4_enable);
                    break;
                case "sflow_sampled_ipv6_enable":
                    map.put(attributeName, this.sflow_sampled_ipv6_enable);
                    break;
                case "sflow_sampled_raw_packet_enable":
                    map.put(attributeName, this.sflow_sampled_raw_packet_enable);
                    break;
                case "sflow_sampled_record_bytes":
                    map.put(attributeName, this.sflow_sampled_record_bytes);
                    break;
            }
        }

        // Check if the attribute name exists and put the value in the map
        if (attrMapping.containsKey(attr_name)) {
            String actualFieldName = attrMapping.get(attr_name);
            System.out.println("=====actualFieldName====" + actualFieldName + "," + value);
            map.put(actualFieldName, value);
        }

        System.out.println("====mapaeeeeeeeeeee=====" + map);
        System.out.println("Set value for " + attr_name + ": " + value);
        System.out.println("mapppppp"+map);
        return map;
    }

*/

/*
    public Map<String, Object> setSubKey(String subKey) {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");
        map.put("sflow_counters_enable", this.sflow_counters_enable);
        map.put("sflow_counters_expanded_enable", this.sflow_counters_expanded_enable);
        map.put("sflow_counters_interval", this.sflow_counters_interval);
        map.put("sflow_flow_enable", this.sflow_flow_enable);
        map.put("sflow_flow_expanded_enable", this.sflow_flow_expanded_enable);
        map.put("sflow_if_counters_enable", this.sflow_if_counters_enable);
        map.put("sflow_sample_direction", this.sflow_sample_direction);
        map.put("sflow_sample_rate_max", this.sflow_sample_rate_max);
        map.put("sflow_sample_rate_threshold", this.sflow_sample_rate_threshold);
        map.put("sflow_sampled_ethernet_enable", this.sflow_sampled_ethernet_enable);
        map.put("sflow_sampled_ipv4_enable", this.sflow_sampled_ipv4_enable);
        map.put("sflow_sampled_ipv6_enable", this.sflow_sampled_ipv6_enable);
        map.put("sflow_sampled_raw_packet_enable", this.sflow_sampled_raw_packet_enable);
        map.put("sflow_sampled_record_bytes", this.sflow_sampled_record_bytes);

        return map;
    }*/

   /* public Map<String, Object> toMaping() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");
        map.put("sflow_counters_enable", this.sflow_counters_enable);
        map.put("sflow_counters_expanded_enable", this.sflow_counters_expanded_enable);
        map.put("sflow_counters_interval", this.sflow_counters_interval);
        map.put("sflow_flow_enable", this.sflow_flow_enable);
        map.put("sflow_flow_expanded_enable", this.sflow_flow_expanded_enable);
        map.put("sflow_if_counters_enable", this.sflow_if_counters_enable);
        map.put("sflow_sample_direction", this.sflow_sample_direction);
        map.put("sflow_sample_rate_max", this.sflow_sample_rate_max);
        map.put("sflow_sample_rate_threshold", this.sflow_sample_rate_threshold);
        map.put("sflow_sampled_ethernet_enable", this.sflow_sampled_ethernet_enable);
        map.put("sflow_sampled_ipv4_enable", this.sflow_sampled_ipv4_enable);
        map.put("sflow_sampled_ipv6_enable", this.sflow_sampled_ipv6_enable);
        map.put("sflow_sampled_raw_packet_enable", this.sflow_sampled_raw_packet_enable);
        map.put("sflow_sampled_record_bytes", this.sflow_sampled_record_bytes);

        return map;
    }*/
}

