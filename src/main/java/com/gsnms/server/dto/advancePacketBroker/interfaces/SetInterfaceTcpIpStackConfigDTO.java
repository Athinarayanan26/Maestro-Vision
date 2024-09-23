package com.gsnms.server.dto.advancePacketBroker.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class SetInterfaceTcpIpStackConfigDTO {
    @JsonProperty(value = "Mac Addrress")
    private String mac_addr;
    @JsonProperty(value = "Server Ip List")
    private Object server_ip_list;
    @JsonProperty(value = "Tcpip Stack On")
    private Boolean tcpip_stack_on;

    public SetInterfaceTcpIpStackConfigDTO(Map<String, Object> dynamicValue) {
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
