package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor

public class IngressConfigListDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;


    @JsonProperty(value = "Alias")
    private String alias;

    @JsonProperty(value = "Admin Status")
    private Object admin_status;

    @JsonProperty(value = "Deduplication Enable")
    private Object deduplication_enable;

    @JsonProperty(value = "Ignore L5 Node")
    private Object ignore_l5_node;

    @JsonProperty(value = "Interface Type")
    private String interface_type;

    @JsonProperty(value = "Vid Traf Identification Enable")
    private Object vid_traf_identification_enable;

    @JsonProperty(value = "Port List")
    private Object port_list;

    @JsonProperty(value = "Ingress Config")
    private IngressIngressConfigDTO ingress_config;
    @JsonProperty(value = "IP Reass Config")
    private IngressIpReassConfigDTO ip_reass_config;
    @JsonProperty(value = "Tcp Encap Config")
    private IngressTcpEncapConfigDTO tcp_encap_config;
    @JsonProperty(value = "Tcp Reass Config")
    private IngressTcpReassConfigDTO tcp_reass_config;
    @JsonProperty(value = "Tcpip Stack Config")
    private IngressTcpIpStackConfigDTO tcpip_stack_config;
    @JsonProperty(value = "Deduplication Config")
    private IngressDeduplicationDTO deduplication_config;
    @JsonProperty(value = "Egress Config")
    private IngressEgressDTO egress_config;


    @JsonProperty("Mac")
    private String mac;

    @JsonProperty("Ipv4 Addr")
    private String ipv4_addr;

    @JsonProperty("Ipv6 Addr")
    private String ipv6_addr;

    @JsonProperty("Ipv4 Gateway")
    private String ipv4_gateway;

    @JsonProperty("Ipv6 Gateway")
    private String ipv6_gateway;

    @JsonProperty("Ipaddr Mask")
    private String ipaddr_mask;

    @JsonProperty("Arp Send Flag")
    private Object arp_send_flag;

    @JsonProperty("Neighbor Discover Flag")
    private Object neighbor_discover_flag;

    @JsonProperty("Port Id")
    private Object port_id;



    public IngressConfigListDTO(Map<String, Object> dynamicValue) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.alias = dynamicValue.containsKey("alias") ?advanceCommonUtils.convertToString(dynamicValue.get("alias")) : "";

//        this.admin_status = getStringFromMap(dynamicValue, "admin_status");

        Object value = dynamicValue.getOrDefault("admin_status", "1");
        if (value instanceof Number) {
            int syncTime = ((Number) value).intValue();
            if (syncTime >= 0 && syncTime <= 1) { //realm value is 0 to 2^16-1
                this.admin_status = syncTime;
            } else {
                this.admin_status = 1; // Default value if out of range
            }
        } else {
            this.admin_status = 1; // Default value if not a number
        }

      //  Object deduplication = dynamicValue.getOrDefault("deduplication_enable", "0");

        this.deduplication_enable = dynamicValue.getOrDefault("deduplication_enable", 1);
        this.ignore_l5_node = dynamicValue.getOrDefault("ignore_l5_node", 0);



//        this.deduplication_enable = getStringFromMap(dynamicValue, "deduplication_enable");
      //  this.ignore_l5_node = getStringFromMap(dynamicValue, "ignore_l5_node");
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
        this.vid_traf_identification_enable = dynamicValue.getOrDefault("vid_traf_identification_enable", 0);

        Map<String, Object> ingressObj = (Map<String, Object>) dynamicValue.get("ingress_config");
        this.ingress_config = new IngressIngressConfigDTO(ingressObj  != null ? ingressObj : new HashMap<>());

        Map<String, Object> ipreassObj = (Map<String, Object>) dynamicValue.get("ip_reass_config");
        this.ip_reass_config = new IngressIpReassConfigDTO(ipreassObj != null ? ipreassObj : new HashMap<>());

        Map<String, Object> tcpEncapConfig = (Map<String, Object>) dynamicValue.get("tcp_encap_config");
        this.tcp_encap_config = new IngressTcpEncapConfigDTO(tcpEncapConfig != null ? tcpEncapConfig : new HashMap<>());

        Map<String, Object> tcpReassConfig = (Map<String, Object>) dynamicValue.get("tcp_reass_config");
        this.tcp_reass_config = new IngressTcpReassConfigDTO(tcpReassConfig != null ? tcpReassConfig : new HashMap<>());

        Map<String, Object> tcpStackConfig = (Map<String, Object>) dynamicValue.get("tcpip_stack_config");
        this.tcpip_stack_config = new IngressTcpIpStackConfigDTO(tcpStackConfig != null ? tcpStackConfig : new HashMap<>());

        if(this.deduplication_enable!= null && (this.deduplication_enable).equals("1")) {
            Map<String, Object> deDuplicationConfig = (Map<String, Object>) dynamicValue.get("deduplication_config");
            this.deduplication_config = new IngressDeduplicationDTO(deDuplicationConfig != null ? deDuplicationConfig : new HashMap<>());
        }
        else {
            this.deduplication_config = null;
        }
        Map<String, Object> egressConfig = (Map<String, Object>) dynamicValue.get("egress_config");
        this.egress_config = new IngressEgressDTO(egressConfig != null ? egressConfig : new HashMap<>());

        this.arp_send_flag = dynamicValue.getOrDefault("arp_send_flag", "0");
        this.neighbor_discover_flag = dynamicValue.getOrDefault("neighbor_discover_flag", "0");
        this.port_id = dynamicValue.getOrDefault("port_id", "");

        this.mac = dynamicValue.containsKey("mac") ?advanceCommonUtils.convertToString(dynamicValue.get("mac")) : "";
        this.ipv4_addr = dynamicValue.containsKey("ipv4_addr") ?advanceCommonUtils.convertToString(dynamicValue.get("ipv4_addr")) : "";
        this.ipv6_addr = dynamicValue.containsKey("ipv6_addr") ?advanceCommonUtils.convertToString(dynamicValue.get("ipv6_addr")) : "";
        this.ipv4_gateway = dynamicValue.containsKey("ipv4_gateway") ?advanceCommonUtils.convertToString(dynamicValue.get("ipv4_gateway")) : "";
        this.ipv6_gateway = dynamicValue.containsKey("ipv6_gateway") ?advanceCommonUtils.convertToString(dynamicValue.get("ipv4_gateway")) : "";
        this.ipaddr_mask = dynamicValue.containsKey("ipaddr_mask") ?advanceCommonUtils.convertToString(dynamicValue.get("ipaddr_mask")) : "";
    }


    private boolean isValidType(String type) {
        return "normal".equals(type) || "loopback".equals(type) || "force_tx".equals(type) || "normal_and_check".equals(type) || "tunnel".equals(type);
    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }


    public Map<String, Object> toIngressMap(Map<String, Object> dynamicAttributes) {
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String key = entry.getKey();
            String value = entry.getValue().toString();

            // Split the key by '/'
            String[] parts = key.split("/");

            if (parts.length == 1) {
                // Handle top-level attributes
                switch (key) {
                    case "Alias":
                        resultMap.put("alias", value);
                        break;
                    case "Admin Status":
                        resultMap.put("admin_status", value);
                        break;
                    case "Deduplication Enable":
                        resultMap.put("deduplication_enable", value);
                        break;
                    case "Ignore L5 Node":
                        resultMap.put("ignore_l5_node", value);
                        break;
                    case "Interface Type":
                        resultMap.put("interface_type", value);
                        break;
                    case "Vid Traf Identification Enable":
                        resultMap.put("vid_traf_identification_enable", value);
                        break;
                    case "Port List":
                        resultMap.put("port_list", value);
                        break;
                    case "Mac":
                        resultMap.put("mac", value);
                        break;
                    case "Ipv4 Addr":
                        resultMap.put("ipv4_addr", value);
                        break;
                    case "Ipv6 Addr":
                        resultMap.put("ipv6_addr", value);
                        break;
                    case "Ipv4 Gateway":
                        resultMap.put("ipv4_gateway", value);
                        break;
                    case "Ipv6 Gateway":
                        resultMap.put("ipv6_gateway", value);
                        break;
                    case "Ipaddr Mask":
                        resultMap.put("ipaddr_mask", value);
                        break;
                    case "Arp Send Flag":
                        resultMap.put("arp_send_flag", value);
                        break;
                    case "Neighbor Discover Flag":
                        resultMap.put("neighbor_discover_flag", value);
                        break;
                    case "Port Id":
                        resultMap.put("port_id", value);
                        break;
                    default:
                        break;
                }
            }

            if (parts.length >= 2) {
                String configType = parts[0];
                String remainingKey = parts[1];
                Map<String, Object> remainingAttributes = new HashMap<>();
                remainingAttributes.put(remainingKey, value);


                Map<String, Object> nestedMap = new HashMap<>();
                switch (configType) {
                    case "Ingress Config":
                        this.ingress_config = new IngressIngressConfigDTO(new HashMap<>());
                        nestedMap = ingress_config.toMap(remainingAttributes);
                        break;
                    case "IP Reass Config":
                        this.ip_reass_config = new IngressIpReassConfigDTO(new HashMap<>());
                        nestedMap = ip_reass_config.toMap(remainingAttributes);
                        break;
                    case "Tcp Encap Config":
                        this.tcp_encap_config = new IngressTcpEncapConfigDTO(new HashMap<>());
                        nestedMap = tcp_encap_config.toMap(remainingAttributes);
                        break;
                    case "Tcp Reass Config":
                        this.tcp_reass_config = new IngressTcpReassConfigDTO(new HashMap<>());
                        nestedMap = tcp_reass_config.toMap(remainingAttributes);
                        break;
                    case "Tcpip Stack Config":
                        this.tcpip_stack_config = new IngressTcpIpStackConfigDTO(new HashMap<>());
                        nestedMap = tcpip_stack_config.toMap(remainingAttributes);
                        break;
                    case "Deduplication Config":
                        this.deduplication_config = new IngressDeduplicationDTO(new HashMap<>());
                        nestedMap = deduplication_config.toMap(remainingAttributes);
                        break;
                    case "Egress Config":
                        this.egress_config = new IngressEgressDTO(new HashMap<>());
                        nestedMap = egress_config.toMap(remainingAttributes);
                        break;
                    default:
                        break;
                }

                // Flatten the structure by combining keys
                for (Map.Entry<String, Object> nestedEntry : nestedMap.entrySet()) {
                    String flattenedKey = configType.toLowerCase().replace(" ", "_") + "/" + nestedEntry.getKey();
                    resultMap.put(flattenedKey, nestedEntry.getValue());
                }
            }
        }

        return resultMap;
    }

    public Map<String, Object> toPatchMap(Map<String, Object> dynamicAttributes) {

        Map<String, Object> finalResult = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Split the key by '/'
            String[] parts = key.split("/");

            if (parts.length == 1) {
                // Handle top-level attributes
                switch (key) {
                    case "Alias":
                        this.alias = value.toString();
                        finalResult.put("/alias", value); // Add to finalResult
                        break;
                    case "Admin Status":
                        this.admin_status = value;
                        finalResult.put("/admin_status", value); // Add to finalResult
                        break;
                    case "Deduplication Enable":
                        this.deduplication_enable = value.toString();
                        finalResult.put("/deduplication_enable", value); // Add to finalResult
                        break;
                    case "Ignore L5 Node":
                        this.ignore_l5_node = value;
                        finalResult.put("/ignore_l5_node", value); // Add to finalResult
                        break;
                    case "Interface Type":
                        this.interface_type = value.toString();
                        finalResult.put("/interface_type", value); // Add to finalResult
                        break;
                    case "Vid Traf Identification Enable":
                        this.vid_traf_identification_enable = value.toString();
                        finalResult.put("/vid_traf_identification_enable", value); // Add to finalResult
                        break;
                    case "Port List":
                        this.port_list = value;
                        finalResult.put("/port_list", value); // Add to finalResult
                        break;
                    case "Mac":
                        this.mac = value.toString();
                        finalResult.put("/mac", value); // Add to finalResult
                        break;
                    case "Ipv4 Addr":
                        this.ipv4_addr = value.toString();
                        finalResult.put("/ipv4_addr", value); // Add to finalResult
                        break;
                    case "Ipv6 Addr":
                        this.ipv6_addr = value.toString();
                        finalResult.put("/ipv6_addr", value); // Add to finalResult
                        break;
                    case "Ipv4 Gateway":
                        this.ipv4_gateway = value.toString();
                        finalResult.put("/ipv4_gateway", value); // Add to finalResult
                        break;
                    case "Ipv6 Gateway":
                        this.ipv6_gateway = value.toString();
                        finalResult.put("/ipv6_gateway", value); // Add to finalResult
                        break;
                    case "Ipaddr Mask":
                        this.ipaddr_mask = value.toString();
                        finalResult.put("/ipaddr_mask", value); // Add to finalResult
                        break;
                    case "Arp Send Flag":
                        this.arp_send_flag = value;
                        finalResult.put("/arp_send_flag", value); // Add to finalResult
                        break;
                    case "Neighbor Discover Flag":
                        this.neighbor_discover_flag = value;
                        finalResult.put("/neighbor_discover_flag", value); // Add to finalResult
                        break;
                    case "Port Id":
                        this.port_id = value;
                        finalResult.put("/port_id", value); // Add to finalResult
                        break;
                    default:
                        break;
                }
            } else if (parts.length >= 2) {
                String configType = parts[0];

                String remainingKey = parts[1];
                Map<String, Object> nestedAttributes = new HashMap<>();
                nestedAttributes.put(remainingKey, value);

                String extractedKey;
                switch (configType) {
                    case "Ingress Config":
                        if (this.ingress_config == null) {
                            this.ingress_config = new IngressIngressConfigDTO(new HashMap<>());
                        }
                        extractedKey = this.ingress_config.toMap(nestedAttributes).keySet().iterator().next();
                        finalResult.put("/ingress_config/" + extractedKey, value);
                        break;

                    case "IP Reass Config":
                        if (this.ip_reass_config == null) {
                            this.ip_reass_config = new IngressIpReassConfigDTO(new HashMap<>());
                        }
                        extractedKey = this.ip_reass_config.toMap(nestedAttributes).keySet().iterator().next();
                        finalResult.put("/ip_reass_config/" + extractedKey, value);
                        break;

                    case "Tcp Encap Config":

                        if (this.tcp_encap_config == null) {
                            this.tcp_encap_config = new IngressTcpEncapConfigDTO(new HashMap<>());
                        }

                        extractedKey = this.tcp_encap_config.toMap(nestedAttributes).keySet().iterator().next();

                        finalResult.put("/tcp_encap_config/" + extractedKey, value);
                        break;

                    case "Tcp Reass Config":
                        if (this.tcp_reass_config == null) {
                            this.tcp_reass_config = new IngressTcpReassConfigDTO(new HashMap<>());
                        }
                        extractedKey = this.tcp_reass_config.toMap(nestedAttributes).keySet().iterator().next();
                        finalResult.put("/tcp_reass_config/" + extractedKey, value);
                        break;

                    case "Tcpip Stack Config":
                        if (this.tcpip_stack_config == null) {
                            this.tcpip_stack_config = new IngressTcpIpStackConfigDTO(new HashMap<>());
                        }
                        extractedKey = this.tcpip_stack_config.toMap(nestedAttributes).keySet().iterator().next();
                        finalResult.put("/tcpip_stack_config/" + extractedKey, value);
                        break;

                    case "Deduplication Config":
                        if (this.deduplication_config == null) {
                            this.deduplication_config = new IngressDeduplicationDTO(new HashMap<>());
                        }
                        else {
                            this.deduplication_config = new IngressDeduplicationDTO(new HashMap<>());
                            extractedKey = this.deduplication_config.toMap(nestedAttributes).keySet().iterator().next();
                            finalResult.put("/deduplication_config/" + extractedKey, value);
                        }
                        break;

                    case "Egress Config":
                        if (this.egress_config == null) {
                            this.egress_config = new IngressEgressDTO(new HashMap<>());
                        }
                        extractedKey = this.egress_config.toMap(nestedAttributes).keySet().iterator().next();
                        finalResult.put("/egress_config/" + extractedKey, value);
                        break;

                    default:
                        break;
                }
            }
        }

        return finalResult;
    }

    // Simplified toMap function

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();

        if (this.alias != null) {
            map.put("alias", this.alias);
        }

        if (this.admin_status != null) {
            map.put("admin_status", this.admin_status);
        }

        if (this.deduplication_enable != null) {
            map.put("deduplication_enable", this.deduplication_enable);
        }

        if (this.ignore_l5_node != null) {
            map.put("ignore_l5_node", this.ignore_l5_node);
        }

        if (this.interface_type != null) {
            map.put("interface_type", this.interface_type);
        }

        if (this.port_list != null) {
            map.put("port_list", this.port_list);
        }

        if (this.mac != null) {
            map.put("mac", this.mac);
        }

        if (this.ipv4_addr != null) {
            map.put("ipv4_addr", this.ipv4_addr);
        }

        if (this.ipv6_addr != null) {
            map.put("ipv6_addr", this.ipv6_addr);
        }

        if (this.ipv4_gateway != null) {
            map.put("ipv4_gateway", this.ipv4_gateway);
        }

        if (this.ipv6_gateway != null) {
            map.put("ipv6_gateway", this.ipv6_gateway);
        }

        if (this.ipaddr_mask != null) {
            map.put("ipaddr_mask", this.ipaddr_mask);
        }

        if (this.arp_send_flag != null) {
            map.put("arp_send_flag", this.arp_send_flag);
        }

        if (this.neighbor_discover_flag != null) {
            map.put("neighbor_discover_flag", this.neighbor_discover_flag);
        }


        if (this.port_id != null) {
            map.put("port_id", this.port_id);
        }

        if (this.vid_traf_identification_enable != null) {
            map.put("vid_traf_identification_enable", this.vid_traf_identification_enable);
        }

        if (ingress_config != null) map.put("ingress_config", ingress_config.toPutMap());

        if (ip_reass_config != null) map.put("ip_reass_config", ip_reass_config.toPutMap());

        if (tcp_encap_config != null) map.put("tcp_encap_config", tcp_encap_config.toPutMap());

        if (tcp_reass_config != null) map.put("tcp_reass_config", tcp_reass_config.toPutMap());

        if (tcpip_stack_config != null) map.put("tcpip_stack_config", tcpip_stack_config.toPutMap());

        if (deduplication_config != null) map.put("deduplication_config", deduplication_config.toPutMap());

        if (egress_config != null) map.put("egress_config", egress_config.toPutMap());

        return map;
    }
}


