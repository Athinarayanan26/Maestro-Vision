package com.gsnms.server.dto.advanceResponse.interfaces;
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

public class InterfacePhyConfigListDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Interface Type")
    private Object interface_type;

    @JsonProperty(value = "Mac")
    private Object mac;

    @JsonProperty(value = "Arp Send Flag")
    private Object arp_send_flag;

    @JsonProperty(value = "Ipv4 Addr")
    private Object ipv4_addr;

    @JsonProperty(value = "Ipv6 Addr")
    private Object ipv6_addr;

    @JsonProperty(value = "Ipv4 Gateway")
    private Object ipv4_gateway;

    @JsonProperty(value = "Ipv6 Gateway")
    private Object ipv6_gateway;

    @JsonProperty(value = "Ipaddr Mask")
    private Object ipaddr_mask;

    @JsonProperty(value = "Neighbor Discover Flag")
    private Object neighbor_discover_flag;

    public InterfacePhyConfigListDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.arp_send_flag = stringObjectMap.getOrDefault("arp_send_flag", "0");
        this.neighbor_discover_flag = stringObjectMap.getOrDefault("neighbor_discover_flag", "0");
        this.ipaddr_mask = stringObjectMap.getOrDefault("ipaddr_mask", "0");
        this.interface_type = stringObjectMap.containsKey("interface_type") ? advanceCommonUtils.convertToString(stringObjectMap.get("interface_type")) : "normal";
        this.mac = stringObjectMap.containsKey("mac") ? advanceCommonUtils.convertToString(stringObjectMap.get("mac")) : "00:00:00:00:00:00";
        this.ipv4_addr = stringObjectMap.containsKey("ipv4_addr") ? advanceCommonUtils.convertToString(stringObjectMap.get("ipv4_addr")) : "0.0.0.0";
        this.ipv6_addr = stringObjectMap.containsKey("ipv6_addr") ? advanceCommonUtils.convertToString(stringObjectMap.get("ipv6_addr")) : "::";
        this.ipv4_gateway = stringObjectMap.containsKey("ipv4_gateway") ? advanceCommonUtils.convertToString(stringObjectMap.get("ipv4_gateway")) : "0.0.0.0";
        this.ipv6_gateway = stringObjectMap.containsKey("ipv6_gateway") ? advanceCommonUtils.convertToString(stringObjectMap.get("ipv6_gateway")) : "::";
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.arp_send_flag != null) {
            map.put("arp_send_flag", this.arp_send_flag);
        }
        if (this.neighbor_discover_flag != null) {
            map.put("neighbor_discover_flag", this.neighbor_discover_flag);
        }
        if (this.interface_type != null) {
            map.put("interface_type", this.interface_type);
        }
        if (this.mac != null) {
            map.put("mac", this.mac);
        }
        if (this.ipv4_addr != null) {
            map.put("ipv4_addr", this.ipv4_addr);
        }
        if (this.ipv6_addr != null) {
            map.put("ipv6_addr", this.ipv6_addr);
        }
        if (this.ipv4_gateway != null) {
            map.put("ipv4_gateway", this.ipv4_gateway);
        }
        if (this.ipv6_gateway != null) {
            map.put("ipv6_gateway", this.ipv6_gateway);
        }
        if (this.ipaddr_mask != null) {
            map.put("ipaddr_mask", this.ipaddr_mask);
        }
        return map;
    }

    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {
        Map<String, Object> map = new HashMap<>();
        Map<String, String> attrMapping = new HashMap<>();

        attrMapping.put("Interface Type", "interface_type");
        attrMapping.put("Mac", "mac");
        attrMapping.put("Arp Send Flag", "arp_send_flag");
        attrMapping.put("Ipv4 Addr", "ipv4_addr");
        attrMapping.put("Ipv6 Addr", "ipv6_addr");
        attrMapping.put("Ipv4 Gateway", "ipv4_gateway");
        attrMapping.put("Ipv6 Gateway", "ipv6_gateway");
        attrMapping.put("Ipaddr Mask", "ipaddr_mask");
        attrMapping.put("Neighbor Discover Flag", "neighbor_discover_flag");

        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String jsonFieldName = entry.getValue();
            switch (jsonFieldName) {
                case "interface_type":
                    if (this.interface_type != null) {
                        map.put(jsonFieldName, this.interface_type);
                    }
                    break;
                case "mac":
                    if (this.mac != null) {
                        map.put(jsonFieldName, this.mac);
                    }
                    break;
                case "arp_send_flag":
                    if (this.arp_send_flag != null) {
                        map.put(jsonFieldName, this.arp_send_flag);
                    }
                    break;
                case "ipv4_addr":
                    if (this.ipv4_addr != null) {
                        map.put(jsonFieldName, this.ipv4_addr);
                    }
                    break;
                case "ipv6_addr":
                    if (this.ipv6_addr != null) {
                        map.put(jsonFieldName, this.ipv6_addr);
                    }
                    break;
                case "ipv4_gateway":
                    if (this.ipv4_gateway != null) {
                        map.put(jsonFieldName, this.ipv4_gateway);
                    }
                    break;
                case "ipv6_gateway":
                    if (this.ipv6_gateway != null) {
                        map.put(jsonFieldName, this.ipv6_gateway);
                    }
                    break;
                case "ipaddr_mask":
                    if (this.ipaddr_mask != null) {
                        map.put(jsonFieldName, this.ipaddr_mask);
                    }
                    break;
                case "neighbor_discover_flag":
                    if (this.neighbor_discover_flag != null) {
                        map.put(jsonFieldName, this.neighbor_discover_flag);
                    }
                    break;
            }
        }

        Map<String, Object> combinedMap = new HashMap<>();
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String attr_name = entry.getKey();
            Object value = entry.getValue();
            if (attrMapping.containsKey(attr_name)) {
                String actualFieldName = attrMapping.get(attr_name);
                combinedMap.put(actualFieldName, value);
                map.put(actualFieldName, value);
            }
        }
        return combinedMap;
    }
}
