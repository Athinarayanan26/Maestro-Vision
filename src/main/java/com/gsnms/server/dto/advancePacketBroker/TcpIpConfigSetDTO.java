package com.gsnms.server.dto.advancePacketBroker;

import lombok.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import com.fasterxml.jackson.annotation.JsonProperty;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpIpConfigSetDTO {
    private Boolean isUpdate;
    private String deviceId;

    private String interfaceId;  // Add this to capture the dynamic interface name from the JSON
    @JsonProperty(value = "Mac Address")
    private String mac_addr;
    @JsonProperty(value = "Promiscuous")
    private Boolean promiscuous;
    @JsonProperty(value = "Server Ip List")
    private Object server_ip_list;
    @JsonProperty(value = "Tcp Ulp Listen Port")
    private Object tcp_ulp_listen_port;
    @JsonProperty(value = "Tcp Ulp Name")
    private String tcp_ulp_name;
    @JsonProperty(value = "Tcpip Stack On")
    private Boolean tcpip_stack_on;

    private Map<String, Object> igConfigMap = new HashMap<>(); // A map for dynamic interfaces and string data

   @Data
    public static class DynamicIGConfig {
        private String mac_addr;
        private Boolean promiscuous;
        private Object server_ip_list;
        private Object tcp_ulp_listen_port;
        private String tcp_ulp_name;
        private Boolean tcpip_stack_on;
    }
}
