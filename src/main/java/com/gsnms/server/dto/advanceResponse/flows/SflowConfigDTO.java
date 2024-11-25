

package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import io.jsonwebtoken.impl.JwtMap;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SflowConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;



    //private Map<String, Object> nestedConfig;


    private Map<String, Object> sflowParams = new HashMap<>();

    @JsonProperty(value = "Interface Id")
    private Map<String, SflowConfigInterfaceDTO> interfaceId = new HashMap<>();

    @JsonProperty(value = "Version")
    private String version;

    @JsonProperty(value = "Sflow Enable")
    private Object sflow_enable;

    @JsonProperty(value = "Sflow Flow Drop Enable")
    private Object sflow_flow_drop_enable;

    @JsonProperty(value = "Source IP")
    private String src_ip;

    @JsonProperty(value = "Dst IP")
    private String dst_ip;

    @JsonProperty(value = "Src Port")
    private Object src_port;

    @JsonProperty(value = "Destination Port")
    private Object dst_port;

    @JsonProperty(value = "Source MAC")
    private String smac;

    @JsonProperty(value = "Destination MAC")
    private String dmac;


    public SflowConfigDTO(Map<String, Object> sflowMap) { // constructor to initialize from a Map
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        this.version = sflowMap.containsKey("version") ? advanceCommonUtils.convertToString(sflowMap.get("version")) : "";
        this.sflow_enable = sflowMap.getOrDefault("sflow_enable", "0");
        this.sflow_flow_drop_enable = sflowMap.getOrDefault("sflow_flow_drop_enable", "0");
        this.src_ip = sflowMap.containsKey("src_ip") ? advanceCommonUtils.convertToString(sflowMap.get("src_ip")) : "";
        this.dst_ip = sflowMap.containsKey("dst_ip") ? advanceCommonUtils.convertToString(sflowMap.get("dst_ip")) : "";
        this.src_port = sflowMap.getOrDefault("src_port", "6343");
        this.dst_port = sflowMap.getOrDefault("dst_port", "6343");
        this.smac = sflowMap.containsKey("smac") ? advanceCommonUtils.convertToString(sflowMap.get("smac")) : "";
        this.dmac = sflowMap.containsKey("dmac") ? advanceCommonUtils.convertToString(sflowMap.get("dmac")) : "";

        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            System.out.println("=======key========"+key);
            Object value = entry.getValue();
            System.out.println("======value========" +value);

            // Check if the key should be processed
            if (!"version".equals(key) && !"sflow_enable".equals(key) && !"sflow_flow_drop_enable".equals(key) &&
                    !"src_ip".equals(key) && !"dst_ip".equals(key) && !"src_port".equals(key) &&
                    !"dst_port".equals(key) && !"smac".equals(key) && !"dmac".equals(key) &&
                    !"deviceId".equals(key) && !"isUpdate".equals(key)) {

                if (value instanceof Map) {
                    System.out.println("====value====="+value);
                    @SuppressWarnings("unchecked")
                    Map<String, Object> valueMap = (Map<String, Object>) value;
                    System.out.println("====valueMap====" +valueMap);

                    // Pass the value map to the constructor of SflowConfigInterfaceDTO
                    SflowConfigInterfaceDTO interfaceDTO = new SflowConfigInterfaceDTO(valueMap);
                    this.interfaceId.put(key, interfaceDTO);
                }
            }
        }
    }


    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:" + map);

        // Static fields mapping
        if (this.version != null && !this.version.isEmpty()) {
            map.put("version", this.version);
        }
        if (this.sflow_enable != null) {
            map.put("sflow_enable", this.sflow_enable);
        }
        if (this.sflow_flow_drop_enable != null) {
            map.put("sflow_flow_drop_enable", this.sflow_flow_drop_enable);
        }
        if (this.src_ip != null && !this.src_ip.isEmpty()) {
            map.put("src_ip", this.src_ip);
        }
        if (this.dst_ip != null && !this.dst_ip.isEmpty()) {
            System.out.println("dst_ip: " + this.dst_ip);
            map.put("dst_ip", this.dst_ip);
        }
        if (this.src_port != null) {
            System.out.println("src_port: " + this.src_port);
            map.put("src_port", this.src_port);
        }
        if (this.dst_port != null) {
            map.put("dst_port", this.dst_port);
        }
        if (this.smac != null && !this.smac.isEmpty()) {
            map.put("smac", this.smac);
        }
        if (this.dmac != null && !this.dmac.isEmpty()) {
            map.put("dmac", this.dmac);
        }

        Map<String, Object> modifiedSflowParams = new HashMap<>();

        Map<String, Object> combMap = new HashMap<>();
        SflowConfigInterfaceDTO interfaceDTO;
            for (Map.Entry<String, Object> entry : sflowParams.entrySet()) {
                String key = entry.getKey();
                Object value = entry.getValue();

                // Split the key by "/" to determine the dynamic prefix
                String[] keyParts = key.split("/");
                if (keyParts.length > 1) {

                    System.out.println("values in part 0"+keyParts[0]);
                    // Construct the new key without the prefix
                    String part2 = keyParts[1]; // Take the part after the prefix

                    // Initialize SflowConfigInterfaceDTO for each iteration
                    interfaceDTO = new SflowConfigInterfaceDTO();

                    // Create a new dynamicAttributes map for this key-value pair
                    Map<String, Object> dynamicAttributes = new HashMap<>();

                    // Add part2 (new key) and value to dynamicAttributes
                    dynamicAttributes.put(part2, value);

                    // Set dynamic attributes and retrieve the combined map'
                    combMap = interfaceDTO.setSimpleValue(dynamicAttributes);
                    System.out.println("=====DYNAMIC=====" + dynamicAttributes);
                    System.out.println("combMap=========" + combMap);
                    modifiedSflowParams.put(keyParts[0],combMap);


                 //   modifiedSflowParams.putAll(combMap);
                } else {
                    modifiedSflowParams.put(key, value);
                }
        }
        //map.putAll(modifiedSflowParams);
        map.putAll(modifiedSflowParams);
            System.out.println("====sflow map====" + map);
            return map;

    }

/*
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:" + map);

        // Static fields mapping
        if (this.version != null && !this.version.isEmpty()) {
            map.put("version", this.version);
        }
        if (this.sflow_enable != null) {
            map.put("sflow_enable", this.sflow_enable);
        }
        if (this.sflow_flow_drop_enable != null) {
            map.put("sflow_flow_drop_enable", this.sflow_flow_drop_enable);
        }
        if (this.src_ip != null && !this.src_ip.isEmpty()) {
            map.put("src_ip", this.src_ip);
        }
        if (this.dst_ip != null && !this.dst_ip.isEmpty()) {
            System.out.println("dst_ip: " + this.dst_ip);
            map.put("dst_ip", this.dst_ip);
        }
        if (this.src_port != null) {
            System.out.println("src_port: " + this.src_port);
            map.put("src_port", this.src_port);
        }
        if (this.dst_port != null) {
            map.put("dst_port", this.dst_port);
        }
        if (this.smac != null && !this.smac.isEmpty()) {
            map.put("smac", this.smac);
        }
        if (this.dmac != null && !this.dmac.isEmpty()) {
            map.put("dmac", this.dmac);
        }

        Map<String, Object> modifiedSflowParams = new HashMap<>();

        for (Map.Entry<String, Object> entry : sflowParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Split the key by "/" to determine the dynamic prefix
            String[] keyParts = key.split("/");
            if (keyParts.length > 1) {
                String part1 = keyParts[0]; // Prefix
                String part2 = keyParts[1]; // Suffix

                // Reconstruct the full key with the prefix
                String reconstructedKey = part1 + "/" + part2;

                // Add the reconstructed key and value to the modified map
                modifiedSflowParams.put(reconstructedKey, value);
            } else {
                modifiedSflowParams.put(key, value);
            }
        }

        map.putAll(modifiedSflowParams);

        System.out.println("====sflow map====" + map);
        return map;
    }
*/


    @JsonAnySetter
    public void setSflowParams(String key, Object value) {
        sflowParams.put(key, value);
    }

    @JsonAnyGetter
    public Map<String, Object> getSflowParams() {
        return sflowParams;
    }
}