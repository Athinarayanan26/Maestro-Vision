package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceTcpIpStackConfigDTO {
    @JsonProperty(value = "Mac Addrress")
    private String mac_addr;
    @JsonProperty(value = "Server Ip List")
    private Object server_ip_list;
    @JsonProperty(value = "Tcpip Stack On")
    private String tcpip_stack_on;

    public InterfaceTcpIpStackConfigDTO(Map<String, Object> dynamicValue) {

        //if (dynamicValue != null) {

            this.mac_addr = getStringFromMap(dynamicValue, "mac_addr");
            this.server_ip_list = getStringFromMap(dynamicValue, "server_ip_list");
            this.tcpip_stack_on = getStringFromMap(dynamicValue, "tcpip_stack_on");
      //  }

    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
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
}
