package com.gsnms.server.dto.advanceResponse;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.util.Map;

@Data
public class InterfaceConfigListDTO {
    //    private String ig;
    @JsonProperty(value = "Alias")
    private String alias;

    @JsonProperty(value = "Deduplication Enable")
    private String deduplication_enable;

    @JsonProperty(value = "Ignore L5 Node")
    private String ignore_l5_node;

    @JsonProperty(value = "Interface Type")
    private String interface_type;

    @JsonProperty(value = "Port List")
    private Object port_list;

    //    private InterfaceIngressConfigDTO ingressConfig;
//    private InterfaceIpReassConfigDTO ipReassConfig;
//    private InterfaceTcpEncapConfigDTO tcpEncapConfig;
//    private InterfaceTcpReassConfigDTO tcp_reass_config;
//    private InterfaceTcpIpStackConfigDTO tcpip_stack_config;
    @JsonProperty(value = "Vid Traf Identification Enable")
    private String vid_traf_identification_enable;

    public InterfaceConfigListDTO(Map<String, Object> dynamicValue) {
        this.alias = getStringFromMap(dynamicValue, "alias");
        this.deduplication_enable = getStringFromMap(dynamicValue, "deduplication_enable");
        this.ignore_l5_node = getStringFromMap(dynamicValue, "ignore_l5_node");
        this.interface_type = getStringFromMap(dynamicValue, "interface_type");
        this.port_list = dynamicValue.get("port_list");
    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }
}
