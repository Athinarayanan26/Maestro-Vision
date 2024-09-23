package com.gsnms.server.dto.advanceResponse.interfaces;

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
public class InterfaceConfigListDTO {


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String interfaceId;


    @JsonProperty(value = "Alias")
    private String alias;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty(value = "Admin Status")
//    private Object admin_status;

    @JsonProperty(value = "Deduplication Enable")
    private Integer deduplication_enable;

    @JsonProperty(value = "Ignore L5 Node")
    private Integer ignore_l5_node;

    @JsonProperty(value = "Interface Type")
    private String interface_type;

    @JsonProperty(value = "Vid Traf Identification Enable")
    private Integer vid_traf_identification_enable;

    @JsonProperty(value = "Port List")
    private Object port_list;

    @JsonProperty(value = "Ingress Config")
    private InterfaceIngressConfigDTO ingress_config;
    @JsonProperty(value = "IP Reass Config")
    private InterfaceIpReassConfigDTO ip_reass_config;
    @JsonProperty(value = "Tcp Encap Config")
    private InterfaceTcpEncapConfigDTO tcp_encap_config;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
    @JsonProperty(value = "Tcp Reass Config")
    private InterfaceTcpReassConfigDTO tcp_reass_config;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
    @JsonProperty(value = "Tcpip Stack Config")
    private InterfaceTcpIpStackConfigDTO tcpip_stack_config;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
    @JsonProperty(value = "Deduplication Config")
    private InterfaceDeduplicationDTO deduplication_config;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty(value = "Egress Config")
//    private InterfaceEgressDTO egress_config;

//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty("Mac")
//    private String mac;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty("Ipv4 Addr")
//    private String ipv4_addr;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty("Ipv6 Addr")
//    private String ipv6_addr;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty("Ipv4 Gateway")
//    private String ipv4_gateway;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty("Ipv6 Gateway")
//    private String ipv6_gateway;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty("Ipaddr Mask")
//    private String ipaddr_mask;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty("Arp Send Flag")
//    private Object arp_send_flag;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty("Neighbor Discover Flag")
//    private Object neighbor_discover_flag;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    @JsonProperty("Port Id")
//    private Object port_id;

    public InterfaceConfigListDTO(Map<String, Object> dynamicValue) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.alias = dynamicValue.containsKey("alias") ?advanceCommonUtils.convertToString(dynamicValue.get("alias")) : "";

//        this.admin_status = getStringFromMap(dynamicValue, "admin_status");

//        Object value = dynamicValue.getOrDefault("admin_status", "1");
//        if (value instanceof Number) {
//            int syncTime = ((Number) value).intValue();
//            if (syncTime >= 0 && syncTime <= 1) { //realm value is 0 to 2^16-1
//                this.admin_status = syncTime;
//            } else {
//                this.admin_status = 1; // Default value if out of range
//            }
//        } else {
//            this.admin_status = 1; // Default value if not a number
//        }

        this.deduplication_enable = dynamicValue.containsKey("deduplication_enable")
                ? advanceCommonUtils.convertToInt(dynamicValue.get("deduplication_enable"))
                : 0;
        this.ignore_l5_node = dynamicValue.containsKey("ignore_l5_node")
                ? advanceCommonUtils.convertToInt(dynamicValue.get("ignore_l5_node"))
                : 0;
        this.interface_type = getStringFromMap(dynamicValue, "interface_type");

        if (interface_type instanceof String) {
            String mode = (String) interface_type;
            if (isValidType(mode)) {
                this.interface_type = mode;
            } else {
                this.interface_type = ""; // or any other default value
            }
        } else {
            this.interface_type = ""; // Default value if not a string or invalid
        }

        this.port_list = dynamicValue.get("port_list");
        this.vid_traf_identification_enable = dynamicValue.containsKey("vid_traf_identification_enable")
                ? advanceCommonUtils.convertToInt(dynamicValue.get("vid_traf_identification_enable"))
                : 0;
        Map<String, Object> ingressObj = (Map<String, Object>) dynamicValue.get("ingress_config");
        this.ingress_config = new InterfaceIngressConfigDTO(ingressObj);

        Map<String, Object> ipreassObj = (Map<String, Object>) dynamicValue.get("ip_reass_config");
        this.ip_reass_config = new InterfaceIpReassConfigDTO(ipreassObj);

        Map<String, Object> tcpEncapConfig = (Map<String, Object>) dynamicValue.get("tcp_encap_config");
        this.tcp_encap_config = new InterfaceTcpEncapConfigDTO(tcpEncapConfig);

        Map<String, Object> tcpReassConfig = (Map<String, Object>) dynamicValue.get("tcp_reass_config");
        this.tcp_reass_config = new InterfaceTcpReassConfigDTO(tcpReassConfig);
//
        Map<String, Object> tcpStackConfig = (Map<String, Object>) dynamicValue.get("tcpip_stack_config");
        this.tcpip_stack_config = new InterfaceTcpIpStackConfigDTO(tcpStackConfig);
//
        if(this.deduplication_enable!= null && (this.deduplication_enable).equals("1")) {
            Map<String, Object> deDuplicationConfig = (Map<String, Object>) dynamicValue.get("deduplication_config");
            this.deduplication_config = new InterfaceDeduplicationDTO(deDuplicationConfig);
        }
        else {
            this.deduplication_config = null;
        }
//        Map<String, Object> egressConfig = (Map<String, Object>) dynamicValue.get("egress_config");
//        this.egress_config = new InterfaceEgressDTO(egressConfig);
//
//        this.arp_send_flag = dynamicValue.getOrDefault("arp_send_flag", "0");
//        this.neighbor_discover_flag = dynamicValue.getOrDefault("neighbor_discover_flag", "0");
//        this.port_id = dynamicValue.getOrDefault("port_id", "");
//
//        this.mac = dynamicValue.containsKey("mac") ?advanceCommonUtils.convertToString(dynamicValue.get("mac")) : "";
//        this.ipv4_addr = dynamicValue.containsKey("ipv4_addr") ?advanceCommonUtils.convertToString(dynamicValue.get("ipv4_addr")) : "";
//        this.ipv6_addr = dynamicValue.containsKey("ipv6_addr") ?advanceCommonUtils.convertToString(dynamicValue.get("ipv6_addr")) : "";
//        this.ipv4_gateway = dynamicValue.containsKey("ipv4_gateway") ?advanceCommonUtils.convertToString(dynamicValue.get("ipv4_gateway")) : "";
//        this.ipv6_gateway = dynamicValue.containsKey("ipv6_gateway") ?advanceCommonUtils.convertToString(dynamicValue.get("ipv4_gateway")) : "";
//        this.ipaddr_mask = dynamicValue.containsKey("ipaddr_mask") ?advanceCommonUtils.convertToString(dynamicValue.get("ipaddr_mask")) : "";
    }

    private boolean isValidType(String type) {
        return "normal".equals(type) || "loopback".equals(type) || "force_tx".equals(type) || "normal_and_check".equals(type) || "tunnel".equals(type);
    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }
}
