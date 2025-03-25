package com.gsnms.server.dto.advanceResponse.interfaces;


import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

import static java.lang.Boolean.FALSE;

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
    private Boolean arp_send_flag;

    @JsonProperty("Neighbor Discover Flag")
    private Boolean neighbor_discover_flag;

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
        this.arp_send_flag = (Boolean) jsonObject.getOrDefault("arp_send_flag", Boolean.FALSE);
        this.neighbor_discover_flag = (Boolean) jsonObject.getOrDefault("neighbor_discover_flag", Boolean.FALSE);
    }

    public Object toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("mode", this.mode);  // converting field back to map key
        map.put("fec", this.fec);
        map.put("speed", this.speed);
        map.put("interface_type", this.interface_type);
        map.put("mac", this.mac);
        map.put("ipv4_addr", this.ipv4_addr);
        map.put("ipv6_addr", this.ipv6_addr);
        map.put("ipv4_gateway", this.ipv4_gateway);
        map.put("ipv6_gateway", this.ipv6_gateway);
        map.put("ipaddr_mask", this.ipaddr_mask);
        map.put("arp_send_flag", this.arp_send_flag);
        map.put("neighbor_discover_flag", this.neighbor_discover_flag);
        return map;
    }
}
