package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class IngressTcpIpStackConfigDTO {
    @JsonProperty(value = "Mac Addrress")
    private String mac_addr;
    @JsonProperty(value = "Server Ip List")
    private Object server_ip_list;
    @JsonProperty(value = "Tcpip Stack On")
    private String tcpip_stack_on;

    public IngressTcpIpStackConfigDTO(Map<String, Object> dynamicValue) {

        this.mac_addr = getStringFromMap(dynamicValue, "mac_addr");
        this.server_ip_list = getStringFromMap(dynamicValue, "server_ip_list");
        this.tcpip_stack_on = getStringFromMap(dynamicValue, "tcpip_stack_on");

    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }
}
