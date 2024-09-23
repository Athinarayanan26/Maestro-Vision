package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;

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
    private Boolean tcpip_stack_on;

    public InterfaceTcpIpStackConfigDTO(Map<String, Object> dynamicValue) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
            this.mac_addr = getStringFromMap(dynamicValue, "mac_addr");
            this.server_ip_list = getStringFromMap(dynamicValue, "server_ip_list");
            this.tcpip_stack_on = advanceCommonUtils.getBooleanFromMap(dynamicValue, "tcpip_stack_on");
    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }
}
