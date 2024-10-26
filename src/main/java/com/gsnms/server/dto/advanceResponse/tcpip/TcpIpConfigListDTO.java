//package com.gsnms.server.dto.advanceResponse.tcpip;
//
//import com.fasterxml.jackson.annotation.JsonInclude;
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.utils.AdvanceCommonUtils;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.ArrayList;
//import java.util.List;
//import java.util.Map;
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//public class TcpIpConfigListDTO {
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private String deviceId;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private Boolean isUpdate;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private String id;
//
//    @JsonProperty(value = "Server Ip List")
//    private List<String> server_ip_list;
//
//    @JsonProperty(value = "Promiscuous")
//    private Object promiscuous;
//
//    @JsonProperty(value = "Tcpip Stack On")
//    private Object tcpip_stack_on;
//
//    @JsonProperty(value = "Mac Addr")
//    private String mac_addr;
//
//    @JsonProperty(value = "Tcp Ulp Name")
//    private String tcp_ulp_name;
//
//    @JsonProperty(value = "Tcp Ulp Listen Port")
//    private Object tcp_ulp_listen_port;
//
//    // Constructor to set default values
//    public TcpIpConfigListDTO(Map<String, Object> stringObjectMap) {
//        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//        this.server_ip_list = (List<String>) stringObjectMap.getOrDefault("server_ip_list", new ArrayList<>());
//        this.promiscuous = stringObjectMap.getOrDefault("promiscuous", "False");
//        this.tcpip_stack_on = stringObjectMap.getOrDefault("tcpip_stack_on", "False");
//        this.mac_addr = stringObjectMap.containsKey("mac_addr") ? advanceCommonUtils.convertToString(stringObjectMap.get("mac_addr")) : "00:00:00:00:00:00";
//        this.tcp_ulp_name = stringObjectMap.containsKey("tcp_ulp_name") ? advanceCommonUtils.convertToString(stringObjectMap.get("tcp_ulp_name")) : "none";
//        this.tcp_ulp_listen_port = stringObjectMap.getOrDefault("tcp_ulp_listen_port", "0");
//    }
//    @Data
//    public static class DynamicIGConfig {
//        private String mac_addr;
//        private Object promiscuous;
//        private Object server_ip_list;
//        private Object tcp_ulp_listen_port;
//        private String tcp_ulp_name;
//        private Object tcpip_stack_on;
//    }
//}


package com.gsnms.server.dto.advanceResponse.tcpip;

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
public class TcpIpConfigListDTO {

    @JsonProperty(value = "Server Ip List")
    private Object server_ip_list;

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

    public TcpIpConfigListDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.server_ip_list = stringObjectMap.get("server_ip_list");
        this.promiscuous = stringObjectMap.getOrDefault("promiscuous", "False");
        this.tcpip_stack_on = stringObjectMap.getOrDefault("tcpip_stack_on", "False");
        this.mac_addr = stringObjectMap.containsKey("mac_addr") ? advanceCommonUtils.convertToString(stringObjectMap.get("mac_addr")) : "00:00:00:00:00:00";
        this.tcp_ulp_name = stringObjectMap.containsKey("tcp_ulp_name") ? advanceCommonUtils.convertToString(stringObjectMap.get("tcp_ulp_name")) : "none";
        this.tcp_ulp_listen_port = stringObjectMap.getOrDefault("tcp_ulp_listen_port", "0");
    }

    // Method to convert the DTO to a Map
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.server_ip_list != null) {
            map.put("server_ip_list", this.server_ip_list);
        }
        if (this.promiscuous != null) {
            map.put("promiscuous", this.promiscuous);
        }
        if (this.tcpip_stack_on != null) {
            map.put("tcpip_stack_on", this.tcpip_stack_on);
        }
        if (this.mac_addr != null) {
            map.put("mac_addr", this.mac_addr);
        }
        if (this.tcp_ulp_name != null) {
            map.put("tcp_ulp_name", this.tcp_ulp_name);
        }
        if (this.tcp_ulp_listen_port != null) {
            map.put("tcp_ulp_listen_port", this.tcp_ulp_listen_port);
        }

        return map;
    }

    // Method to handle dynamic attributes and set values
    public Map<String, Object> setSimpleValue(Map<String, Object> dynamicAttributes) {
        Map<String, Object> map = new HashMap<>();
        Map<String, String> attrMapping = new HashMap<>();

        // Define attribute mappings
        attrMapping.put("Server Ip List", "server_ip_list");
        attrMapping.put("Promiscuous", "promiscuous");
        attrMapping.put("Tcpip Stack On", "tcpip_stack_on");
        attrMapping.put("Mac Addr", "mac_addr");
        attrMapping.put("Tcp Ulp Name", "tcp_ulp_name");
        attrMapping.put("Tcp Ulp Listen Port", "tcp_ulp_listen_port");

        // Handle known attributes
        for (Map.Entry<String, String> entry : attrMapping.entrySet()) {
            String jsonFieldName = entry.getValue();
            switch (jsonFieldName) {
                case "server_ip_list":
                    if (this.server_ip_list != null) {
                        map.put(jsonFieldName, this.server_ip_list);
                    }
                    break;
                case "promiscuous":
                    if (this.promiscuous != null) {
                        map.put(jsonFieldName, this.promiscuous);
                    }
                    break;
                case "tcpip_stack_on":
                    if (this.tcpip_stack_on != null) {
                        map.put(jsonFieldName, this.tcpip_stack_on);
                    }
                    break;
                case "mac_addr":
                    if (this.mac_addr != null) {
                        map.put(jsonFieldName, this.mac_addr);
                    }
                    break;
                case "tcp_ulp_name":
                    if (this.tcp_ulp_name != null) {
                        map.put(jsonFieldName, this.tcp_ulp_name);
                    }
                    break;
                case "tcp_ulp_listen_port":
                    if (this.tcp_ulp_listen_port != null) {
                        map.put(jsonFieldName, this.tcp_ulp_listen_port);
                    }
                    break;
            }
        }

        // Handle dynamic attributes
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


