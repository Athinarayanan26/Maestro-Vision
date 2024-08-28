package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Map;

@Data
@AllArgsConstructor
public class InterfaceConfigListDTO {

    @JsonProperty(value = "Alias")
    private String alias;

    @JsonProperty(value = "Admin Status")
    private Object admin_status;

    @JsonProperty(value = "Deduplication Enable")
    private String deduplication_enable;

    @JsonProperty(value = "Ignore L5 Node")
    private String ignore_l5_node;

    @JsonProperty(value = "Interface Type")
    private String interface_type;

    @JsonProperty(value = "Port List")
    private Object port_list;
    @JsonProperty(value = "Ingress Config")
    private InterfaceIngressConfigDTO ingress_config;
    @JsonProperty(value = "IP Reass Config")
    private InterfaceIpReassConfigDTO ip_reass_config;
    @JsonProperty(value = "Tcp Encap Config")
    private InterfaceTcpEncapConfigDTO tcp_encap_config;
    @JsonProperty(value = "Tcp Reass Config")
    private InterfaceTcpReassConfigDTO tcp_reass_config;
    @JsonProperty(value = "Tcpip Stack Config")
    private InterfaceTcpIpStackConfigDTO tcpip_stack_config;
    @JsonProperty(value = "Deduplication Config")
    private InterfaceDeduplicationDTO deduplication_config;
    @JsonProperty(value = "Egress Config")
    private InterfaceEgressDTO egress_config;


    @JsonProperty(value = "Vid Traf Identification Enable")
    private String vid_traf_identification_enable;

    public InterfaceConfigListDTO(Map<String, Object> dynamicValue) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.alias = dynamicValue.containsKey("alias") ?advanceCommonUtils.convertToString(dynamicValue.get("alias")) : "";

//        this.admin_status = getStringFromMap(dynamicValue, "admin_status");

        Object value = dynamicValue.getOrDefault("admin_status", "1");
        if (value instanceof Number) {
            int syncTime = ((Number) value).intValue();
            if (syncTime >= 0 && syncTime <= 1) { //realm value is 0 to 2^16-1
                this.admin_status = syncTime;
            } else {
                this.admin_status = 0; // Default value if out of range
            }
        } else {
            this.admin_status = 0; // Default value if not a number
        }

        this.deduplication_enable = getStringFromMap(dynamicValue, "deduplication_enable");
        this.ignore_l5_node = getStringFromMap(dynamicValue, "ignore_l5_node");
        this.interface_type = getStringFromMap(dynamicValue, "interface_type");
        this.port_list = dynamicValue.get("port_list");
        this.vid_traf_identification_enable = getStringFromMap(dynamicValue, "vid_traf_identification_enable");

        Map<String, Object> ingressObj = (Map<String, Object>) dynamicValue.get("ingress_config");
        this.ingress_config = new InterfaceIngressConfigDTO(ingressObj);

        Map<String, Object> ipreassObj = (Map<String, Object>) dynamicValue.get("ip_reass_config");
        this.ip_reass_config = new InterfaceIpReassConfigDTO(ipreassObj);

        Map<String, Object> tcpEncapConfig = (Map<String, Object>) dynamicValue.get("tcp_encap_config");
        this.tcp_encap_config = new InterfaceTcpEncapConfigDTO(tcpEncapConfig);

        Map<String, Object> tcpReassConfig = (Map<String, Object>) dynamicValue.get("tcp_reass_config");
        this.tcp_reass_config = new InterfaceTcpReassConfigDTO(tcpReassConfig);

        Map<String, Object> tcpStackConfig = (Map<String, Object>) dynamicValue.get("tcpip_stack_config");
        this.tcpip_stack_config = new InterfaceTcpIpStackConfigDTO(tcpStackConfig);

        if(this.deduplication_enable!= null && (this.deduplication_enable).equals("1")) {
            Map<String, Object> deDuplicationConfig = (Map<String, Object>) dynamicValue.get("deduplication_config");
            this.deduplication_config = new InterfaceDeduplicationDTO(deDuplicationConfig);
        }
        else {
            this.deduplication_config = null;
        }
        Map<String, Object> egressConfig = (Map<String, Object>) dynamicValue.get("egress_config");
        this.egress_config = new InterfaceEgressDTO(egressConfig);

    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }
}
