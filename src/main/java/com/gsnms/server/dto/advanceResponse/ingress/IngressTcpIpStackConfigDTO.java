package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class IngressTcpIpStackConfigDTO {
    @JsonProperty(value = "Mac Addrress")
    private String mac_addr;
    @JsonProperty(value = "Server Ip List")
    private Object server_ip_list;  // You might want to change this type based on your requirements
    @JsonProperty(value = "Tcpip Stack On")
    private String tcpip_stack_on;

    public IngressTcpIpStackConfigDTO() {}

    public IngressTcpIpStackConfigDTO(Map<String, Object> dynamicValue) {



        this.mac_addr = getStringFromMap(dynamicValue, "mac_addr");
        this.server_ip_list = dynamicValue.get("server_ip_list"); // Assuming it's not a String
        this.tcpip_stack_on = getStringFromMap(dynamicValue, "tcpip_stack_on");
    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesValue) {
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesValue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value: " + key + ", " + value);

            // Update the resultMap based on keys
            if (key.equals("Mac Addrress")) {
                System.out.println("Updating mac_addr");
                resultMap.put("mac_addr", value);
            } else if (key.equals("Server Ip List")) {
                System.out.println("Updating server_ip_list");
                resultMap.put("server_ip_list", value);
            } else if (key.equals("Tcpip Stack On")) {
                System.out.println("Updating tcpip_stack_on");
                resultMap.put("tcpip_stack_on", value);
            }
        }
        return resultMap;
    }

    // New put method
    public void put(Map<String, Object> nestedAttributes) {
        for (Map.Entry<String, Object> entry : nestedAttributes.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            // Update the DTO's properties based on the keys
            switch (key) {
                case "Mac Addrress":
                    this.mac_addr = String.valueOf(value);
                    break;
                case "Server Ip List":
                    this.server_ip_list = value; // Adjust this based on your requirements
                    break;
                case "Tcpip Stack On":
                    this.tcpip_stack_on = String.valueOf(value);
                    break;
                default:
                    System.out.println("Unknown key: " + key);
            }
        }
    }

    public Object toPutMap() {
        Map<String, Object> map = new HashMap<>();


        if (this.mac_addr != null) {
            map.put("mac_addr", this.mac_addr);
        }

        if (this.server_ip_list != null) {
            map.put("server_ip_list", this.server_ip_list);
        }

        if (this.tcpip_stack_on != null) {
            map.put("tcpip_stack_on", this.tcpip_stack_on);
        }


        return map;
    }
}
