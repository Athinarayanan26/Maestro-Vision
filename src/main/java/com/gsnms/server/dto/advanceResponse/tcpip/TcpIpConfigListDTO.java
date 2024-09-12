package com.gsnms.server.dto.advanceResponse.tcpip;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpIpConfigListDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String id;

    @JsonProperty(value = "Server Ip List")
    private String server_ip_list;

    @JsonProperty(value = "Promiscuous")
    private Object promiscuous;

    @JsonProperty(value = "Tcpip Stack On")
    private Object tcpip_stack_on;

    @JsonProperty(value = "Mac Addr")
    private String mac_addr;

    @JsonProperty(value = "Tcp Ulp Name")
    private String tcp_ulp_name;

    @JsonProperty(value = "Tcp Ulp Listen Port")
    private Object tcp_ulp_listen_port;

    // Constructor to set default values
    public TcpIpConfigListDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.server_ip_list = stringObjectMap.containsKey("server_ip_list") ? advanceCommonUtils.convertToString(stringObjectMap.get("server_ip_list")) : "";   //there is some default value
        this.promiscuous = stringObjectMap.getOrDefault("promiscuous", "False");
        this.tcpip_stack_on = stringObjectMap.getOrDefault("tcpip_stack_on", "False");
        this.mac_addr = stringObjectMap.containsKey("mac_addr") ? advanceCommonUtils.convertToString(stringObjectMap.get("mac_addr")) : "00:00:00:00:00:00";
        this.tcp_ulp_name = stringObjectMap.containsKey("tcp_ulp_name") ? advanceCommonUtils.convertToString(stringObjectMap.get("tcp_ulp_name")) : "none";
        this.tcp_ulp_listen_port = stringObjectMap.getOrDefault("tcp_ulp_listen_port", "0");
    }
    @Data
    public static class DynamicIGConfig {
        private String mac_addr;
        private Object promiscuous;
        private Object server_ip_list;
        private Object tcp_ulp_listen_port;
        private String tcp_ulp_name;
        private Object tcpip_stack_on;
    }
}
