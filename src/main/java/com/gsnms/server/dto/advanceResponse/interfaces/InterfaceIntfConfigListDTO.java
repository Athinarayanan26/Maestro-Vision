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

public class InterfaceIntfConfigListDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String id;

    @JsonProperty(value = "Fec")
    private String fec;

    @JsonProperty(value = "Mode")
    private String mode;

    @JsonProperty(value = "Speed")
    private Object speed;

    @JsonProperty("Interface Type")
    private String interface_type;

    @JsonProperty("Mac")
    private String mac;

    @JsonProperty("Ipv4 Addr")
    private String ipv4_addr;

    @JsonProperty("Ipv6 Addr")
    private String ipv6_addr;

    @JsonProperty("Ipv4 Gateway")
    private String ipv4_gateway;

    @JsonProperty("Ipv6 Gateway")
    private String ipv6_gateway;

    @JsonProperty("Ipaddr Mask")
    private String ipaddr_mask;

    @JsonProperty("Arp Send Flag")
    private Object arp_send_flag;

    @JsonProperty("Neighbor Discover Flag")
    private Object neighbor_discover_flag;

    public InterfaceIntfConfigListDTO(Map<String, Object> jsonObject) {

        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.mode = jsonObject.containsKey("mode") ? advanceCommonUtils.convertToString(jsonObject.get("mode")) : "";
        this.fec = jsonObject.containsKey("fec") ? advanceCommonUtils.convertToString(jsonObject.get("fec")) : "";
        this.speed = jsonObject.getOrDefault("speed", "");
        this.interface_type = jsonObject.containsKey("interface_type") ?
                              advanceCommonUtils.convertToString(jsonObject.get("interface_type")) : "";
        this.mac = jsonObject.containsKey("mac") ? advanceCommonUtils.convertToString(jsonObject.get("mac")) : "";
        this.ipv4_addr = jsonObject.containsKey("ipv4_addr") ?
                         advanceCommonUtils.convertToString(jsonObject.get("ipv4_addr")) : "";
        this.ipv6_addr = jsonObject.containsKey("ipv6_addr") ?
                         advanceCommonUtils.convertToString(jsonObject.get("ipv6_addr")) : "";
        this.ipv4_gateway = jsonObject.containsKey("ipv4_gateway") ?
                            advanceCommonUtils.convertToString(jsonObject.get("ipv4_gateway")) : "";
        this.ipv6_gateway = jsonObject.containsKey("ipv6_gateway") ?
                            advanceCommonUtils.convertToString(jsonObject.get("ipv6_gateway")) : "";
        this.ipaddr_mask = jsonObject.containsKey("ipaddr_mask") ?
                           advanceCommonUtils.convertToString(jsonObject.get("ipaddr_mask")) : "";
        this.arp_send_flag = jsonObject.getOrDefault("arp_send_flag", 0);
        this.neighbor_discover_flag = jsonObject.getOrDefault("neighbor_discover_flag", 0);
    }

    public Object toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.mode != null) map.put("mode", this.mode);
        if (this.fec != null) map.put("fec", this.fec);
        if (this.speed != null) map.put("speed", this.speed);
        if (this.interface_type != null) map.put("interface_type", this.interface_type);
        if (this.mac != null) map.put("mac", this.mac);
        if (this.ipv4_addr != null) map.put("ipv4_addr", this.ipv4_addr);
        if (this.ipv6_addr != null) map.put("ipv6_addr", this.ipv6_addr);
        if (this.ipv4_gateway != null) map.put("ipv4_gateway", this.ipv4_gateway);
        if (this.ipv6_gateway != null) map.put("ipv6_gateway", this.ipv6_gateway);
        if (this.ipaddr_mask != null) map.put("ipaddr_mask", this.ipaddr_mask);
        if (this.arp_send_flag != null) map.put("arp_send_flag", this.arp_send_flag);
        if (this.neighbor_discover_flag != null) map.put("neighbor_discover_flag", this.neighbor_discover_flag);
        return map;
    }

}
