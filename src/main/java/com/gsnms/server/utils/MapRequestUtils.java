package com.gsnms.server.utils;

import com.arangodb.ArangoDB;
import com.arangodb.entity.BaseDocument;
import com.arangodb.model.DocumentCreateOptions;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.databind.MapperFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.advancePacketBroker.ConfigSflowStatInterface;
import com.gsnms.server.dto.advancePacketBroker.TcpIpConfigSetDTO;
import com.gsnms.server.dto.advancePacketBroker.interfaces.SetInterfaceConfigListDTO;
import com.gsnms.server.dto.advanceResponse.GreConfigDTO;
import com.gsnms.server.dto.advanceResponse.SfrsyslogConfigDTO;
import com.gsnms.server.dto.advanceResponse.acl.*;
import com.gsnms.server.dto.advanceResponse.actions.ActionsConfigDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsConfigAgeDTO;
import com.gsnms.server.dto.advanceResponse.dns.DnsSyncDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigListDTO;
import com.gsnms.server.dto.advanceResponse.flowRegex.FlowRegexConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.NetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigInterfaceDTO;
import com.gsnms.server.dto.advanceResponse.gtpv.Gtpv2ConfigDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigDTO;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceIngressConfigDTO;
import com.gsnms.server.dto.advanceResponse.sip.SipConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassStatDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapConfigIntfListDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapConfigServerListDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapStatIntfListDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapStatServersListDTO;
import com.gsnms.server.dto.advanceResponse.tcpip.TcpIpGlobalCfgDTO;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class MapRequestUtils {

    public static Map<String, Object> getInterfaceConfig(SflowConfigInterfaceDTO sflowConfigDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("sflow_counters_enable", sflowConfigDTO.getSflow_counters_enable());
        mapRequest.put("sflow_counters_expanded_enable", sflowConfigDTO.getSflow_counters_expanded_enable());
        mapRequest.put("sflow_counters_interval", sflowConfigDTO.getSflow_counters_interval());
        mapRequest.put("sflow_flow_enable", sflowConfigDTO.getSflow_flow_enable());  // Add the src_ip to the mapRequest

        mapRequest.put("sflow_flow_expanded_enable", sflowConfigDTO.getSflow_flow_expanded_enable());
        mapRequest.put("sflow_if_counters_enable", sflowConfigDTO.getSflow_if_counters_enable());
//        mapRequest.put("sflow_sample_direction", sflowConfigDTO.getSflow_sample_direction());
//        mapRequest.put("sflow_sample_mode", sflowConfigDTO.getSflow_sample_mode());  // Add the src_ip to the mapRequest

        mapRequest.put("sflow_sample_rate_max", sflowConfigDTO.getSflow_sample_rate_max());
        mapRequest.put("sflow_sample_rate_threshold", sflowConfigDTO.getSflow_sample_rate_threshold());
        mapRequest.put("sflow_sampled_ethernet_enable", sflowConfigDTO.getSflow_sampled_ethernet_enable());
        mapRequest.put("sflow_sampled_ipv4_enable", sflowConfigDTO.getSflow_sampled_ipv4_enable());  // Add the src_ip to the mapRequest

        mapRequest.put("sflow_sampled_ipv6_enable", sflowConfigDTO.getSflow_sampled_ipv6_enable());
        mapRequest.put("sflow_sampled_raw_packet_enable", sflowConfigDTO.getSflow_sampled_raw_packet_enable());
        mapRequest.put("sflow_sampled_record_bytes", sflowConfigDTO.getSflow_sampled_record_bytes());
        return mapRequest;
    }

    public Map<String, Object> getConfig(SflowConfigDTO configureSflowConfigDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("src_ip", configureSflowConfigDTO.getSrc_ip());  // Add the src_ip to the mapRequest
        mapRequest.put("dmac", configureSflowConfigDTO.getDmac());  // Add the src_ip to the mapRequest
        mapRequest.put("dst_ip", configureSflowConfigDTO.getDst_ip());
        mapRequest.put("dst_port", configureSflowConfigDTO.getDst_port());
        mapRequest.put("sflow_enable", configureSflowConfigDTO.getSflow_enable());
        mapRequest.put("sflow_flow_drop_enable", configureSflowConfigDTO.getSflow_flow_drop_enable());
        mapRequest.put("smac", configureSflowConfigDTO.getSmac());
        mapRequest.put("src_port", configureSflowConfigDTO.getSrc_port());
        return mapRequest;
    }

    public Map<String, Object> getInterfaceStat(ConfigSflowStatInterface sflowStatDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("package_sequence", sflowStatDTO.getPackage_sequence());  // Add the src_ip to the mapRequest
        mapRequest.put("package_sequence_counter", sflowStatDTO.getPackage_sequence_counter());  // Add the src_ip to the mapRequest
        mapRequest.put("package_sequence_flow", sflowStatDTO.getPackage_sequence_flow());
        mapRequest.put("sflow_append_queue_failed", sflowStatDTO.getSflow_append_queue_failed());
        mapRequest.put("sflow_buffer_create", sflowStatDTO.getSflow_buffer_create());
        mapRequest.put("sflow_buffer_delete", sflowStatDTO.getSflow_buffer_delete());
        mapRequest.put("sflow_counters_sample_send", sflowStatDTO.getSflow_counters_sample_send());
        mapRequest.put("sflow_flow_sample_send", sflowStatDTO.getSflow_flow_sample_send());
        return mapRequest;
    }

    public Map<String, Object> getNetflowConfig(NetflowConfigDTO netflowConfigDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("dst_port", netflowConfigDTO.getDst_port());  // Add the src_ip to the mapRequest
        mapRequest.put("mode", netflowConfigDTO.getMode());  // Add the src_ip to the mapRequest
        mapRequest.put("netflow_data_timeout", netflowConfigDTO.getNetflow_data_timeout());
        mapRequest.put("netflow_delay_timeout", netflowConfigDTO.getNetflow_delay_timeout());
        mapRequest.put("netflow_enable", netflowConfigDTO.getNetflow_enable());
        mapRequest.put("netflow_packet_enable", netflowConfigDTO.getNetflow_packet_enable());
        mapRequest.put("netflow_sample_rate_interval", netflowConfigDTO.getNetflow_sample_rate_interval());
        mapRequest.put("netflow_template_timeout", netflowConfigDTO.getNetflow_template_timeout());
        mapRequest.put("repot_data_cnt", netflowConfigDTO.getRepot_data_cnt());
        mapRequest.put("repot_data_minutes", netflowConfigDTO.getRepot_data_minutes());
        mapRequest.put("src_port", netflowConfigDTO.getSrc_port());
        mapRequest.put("version", netflowConfigDTO.getVersion());
        return mapRequest;

    }

    public Map<String, Object> getInterfaceList(SetInterfaceConfigListDTO interfaceConfigListDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("alias", interfaceConfigListDTO.getAlias());
//        mapRequest.put("admin_status", interfaceConfigListDTO.getAdmin_status());
        mapRequest.put("deduplication_enable", interfaceConfigListDTO.getDeduplication_enable());
        mapRequest.put("ignore_l5_node", interfaceConfigListDTO.getIgnore_l5_node());
        mapRequest.put("interface_type", interfaceConfigListDTO.getInterface_type());
        mapRequest.put("vid_traf_identification_enable", interfaceConfigListDTO.getVid_traf_identification_enable());
        mapRequest.put("port_list", interfaceConfigListDTO.getPort_list());
//        mapRequest.put("mac", interfaceConfigListDTO.getMac());
//        mapRequest.put("ipv4_addr", interfaceConfigListDTO.getIpv4Addr());
//        mapRequest.put("ipv6_addr", interfaceConfigListDTO.getIpv6Addr());
//        mapRequest.put("ipv4_gateway", interfaceConfigListDTO.getIpv4Gateway());
//        mapRequest.put("ipv6_gateway", interfaceConfigListDTO.getIpv6Gateway());
//        mapRequest.put("ipaddr_mask", interfaceConfigListDTO.getIpaddrMask());
//        mapRequest.put("arp_send_flag", interfaceConfigListDTO.getArpSendFlag());
//        mapRequest.put("neighbor_discover_flag", interfaceConfigListDTO.getNeighborDiscoverFlag());
//        mapRequest.put("port_id", interfaceConfigListDTO.getPortId());

//        InterfaceIngressConfigDTO ingressConfig = interfaceConfigListDTO.getIngress_config();
//        if (ingressConfig != null) {
//            mapRequest.put("acl_rule_group", ingressConfig.getAcl_rule_group());
//            mapRequest.put("decode_vxlan_port", ingressConfig.getDecode_vxlan_port());
//            mapRequest.put("default_action_id", ingressConfig.getAcl_rule_group());
//            mapRequest.put("tuple_mode", ingressConfig.getDecode_vxlan_port());
//            mapRequest.put("vlan_access_list", ingressConfig.getAcl_rule_group());
//            mapRequest.put("rule_group", ingressConfig.getDecode_vxlan_port());
//            mapRequest.put("rule_to_action", ingressConfig.getAcl_rule_group());
//            mapRequest.put("accept_no_vlan", ingressConfig.getDecode_vxlan_port());
//        }

//        InterfaceIpReassConfigDTO ipReassConfig = interfaceConfigListDTO.getIp_reass_config();
//        if (ipReassConfig != null) {
//            mapRequest.put("ip_reass_cosourcing_drop", ipReassConfig.getIp_reass_cosourcing_drop());
//            mapRequest.put("ip_reass_output_enable", ipReassConfig.getIp_reass_output_enable());
//            mapRequest.put("ip_reass_layers", ipReassConfig.getIp_reass_layers());
//        }

        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.configure(MapperFeature.USE_ANNOTATIONS, false);
        objectMapper.setSerializationInclusion(JsonInclude.Include.NON_NULL);
        Map<String, Object> ingressConfig = objectMapper.convertValue(interfaceConfigListDTO.getIngress_config(), Map.class);
        Map<String, Object> ipReassConfig = objectMapper.convertValue(interfaceConfigListDTO.getIp_reass_config(), Map.class);
        Map<String, Object> tcpReassMap = objectMapper.convertValue(interfaceConfigListDTO.getTcp_reass_config(), Map.class);
        Map<String, Object> tcpipstackMap = objectMapper.convertValue(interfaceConfigListDTO.getTcpip_stack_config(), Map.class);
        Map<String, Object> tcpEncapConfig = objectMapper.convertValue(interfaceConfigListDTO.getTcp_encap_config(), Map.class);
        Map<String, Object> deduplication = objectMapper.convertValue(interfaceConfigListDTO.getDeduplication_config(), Map.class);
//        Map<String, Object> egressConfig = objectMapper.convertValue(interfaceConfigListDTO.getEgress_config(), Map.class);

        mapRequest.put("ingress_config", ingressConfig);
        mapRequest.put("ip_reass_config", ipReassConfig);
        mapRequest.put("tcp_reass_config", tcpReassMap);
        mapRequest.put("tcpip_stack_config", tcpipstackMap);
        mapRequest.put("tcp_encap_config", tcpEncapConfig);
        mapRequest.put("deduplication_config", deduplication);
//        mapRequest.put("egress_config", egressConfig);



        return mapRequest;
    }

    public Map<String, Object> getInterfaceIngressList(InterfaceIngressConfigDTO interfaceDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
//        mapRequest.put("vlan_access_list", interfaceDTO.getVlan_access_list());
//        mapRequest.put("default_action_id", interfaceDTO.getDefault_action_id());
//        mapRequest.put("rule_group", interfaceDTO.getRule_group());
//        mapRequest.put("rule_to_action", interfaceDTO.getRule_to_action());
//        mapRequest.put("tuple_mode", interfaceDTO.getTuple_mode());
//        mapRequest.put("accept_no_vlan", interfaceDTO.getAccept_no_vlan());
        return mapRequest;
    }


    public void saveElagConfig(ElagConfigListDTO configDTO) {
        System.out.println("saveelagconfig");
        // Create ArangoDB instance and connect to the database
        ArangoDB arangoDB = new ArangoDB.Builder().build();
        String dbName = "restconf-db"; // Change to your database name
        String collectionName = "elag"; // Change to your collection name

        // Convert the DTO to a map
        Map<String, Object> mapRequest = getElagConfig(configDTO);

        // Create a BaseDocument from the map
        BaseDocument document = new BaseDocument();
        document.setProperties(mapRequest); // Add the map data to the document

        // Insert the document into ArangoDB collection
        arangoDB.db(dbName).collection(collectionName).insertDocument(document, new DocumentCreateOptions());

        System.out.println("Document saved with key: " + document.getKey());

        // Close ArangoDB connection
        arangoDB.shutdown();
    }


    public Map<String, Object> getElagConfig(ElagConfigListDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("admin_status", configDTO.getAdmin_status());
        mapRequest.put("interfaces", configDTO.getInterfaces());
        mapRequest.put("load_balance_weight", configDTO.getLoad_balance_weight());
        mapRequest.put("load_balance_mode", configDTO.getLoad_balance_mode());

        return mapRequest;
    }

    public Map<String, Object> getTcpReassConfig(TcpReassConfigDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("max_pkt_num", configDTO.getMax_pkt_num());
        mapRequest.put("tcp_session_timeout", configDTO.getTcp_session_timeout());
        mapRequest.put("tcp_stream_timeout", configDTO.getTcp_stream_timeout());
        mapRequest.put("bidirect_reass_enable", configDTO.getBidirect_reass_enable());
        mapRequest.put("find_in_adjust_cache_enable", configDTO.getFind_in_adjust_cache_enable());
        mapRequest.put("first_cache_num", configDTO.getFirst_cache_num());
        return mapRequest;
    }

    public Map<String, Object> getTcpReassStat(TcpReassStatDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("in_order_packet", configDTO.getIn_order_packet());
        mapRequest.put("out_of_order_packet", configDTO.getOut_of_order_packet());
        mapRequest.put("overlap_packet", configDTO.getOverlap_packet());
        mapRequest.put("retransmit_packet", configDTO.getRetransmit_packet());
        mapRequest.put("session_create_num", configDTO.getSession_create_num());
        mapRequest.put("session_demand_close_num", configDTO.getSession_demand_close_num());
        mapRequest.put("session_max_online_num", configDTO.getSession_max_online_num());
        mapRequest.put("session_online_num", configDTO.getSession_online_num());
        mapRequest.put("session_release_num", configDTO.getSession_release_num());
        mapRequest.put("session_timer_delete", configDTO.getSession_timer_delete());
        mapRequest.put("session_timer_submit", configDTO.getSession_timer_submit());
        mapRequest.put("session_timer_submit_fail", configDTO.getSession_timer_submit_fail());
        mapRequest.put("stream_online_num", configDTO.getStream_online_num());
        mapRequest.put("stream_create_num", configDTO.getStream_create_num());
        mapRequest.put("stream_release_num", configDTO.getStream_release_num());
        mapRequest.put("stream_timer_delete", configDTO.getStream_timer_delete());
        mapRequest.put("stream_timer_submit", configDTO.getStream_timer_submit());
        mapRequest.put("stream_timer_submit_fail", configDTO.getStream_timer_submit_fail());
        mapRequest.put("tcp_cache_pkts", configDTO.getTcp_cache_pkts());
        mapRequest.put("release_cache_num", configDTO.getRelease_cache_num());
        return mapRequest;
    }

    public Map<String, Object> getTcpEncapConfigServers(TcpEncapConfigServerListDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("intf_id", configDTO.getIntf_id());
        mapRequest.put("dport", configDTO.getDport());
        mapRequest.put("sip", configDTO.getSip());
        mapRequest.put("dip", configDTO.getDip());
        mapRequest.put("gateway", configDTO.getGateway());
        mapRequest.put("smac", configDTO.getSmac());
        mapRequest.put("dmac", configDTO.getDmac());
        mapRequest.put("stream_cnt", configDTO.getStream_cnt());
        return mapRequest;
    }

    public Map<String, Object> getTcpEncapStatServers(TcpEncapStatServersListDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("pkt_drop", configDTO.getPkt_drop());
        mapRequest.put("pkt_trans", configDTO.getPkt_trans());
        mapRequest.put("pkt_trans_bytes", configDTO.getPkt_trans_bytes());
        mapRequest.put("pre_status", configDTO.getPre_status());
        mapRequest.put("streams", configDTO.getStreams());
        mapRequest.put("total_stream_cnt", configDTO.getTotal_stream_cnt());
        mapRequest.put("working_stream_cnt", configDTO.getWorking_stream_cnt());
        return mapRequest;
    }

    public Map<String, Object> getTcpEncapStatIntf(TcpEncapStatIntfListDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("pkt_drop", configDTO.getPkt_drop());
        mapRequest.put("pkt_received", configDTO.getPkt_received());
        mapRequest.put("pkt_received_bytes", configDTO.getPkt_received_bytes());
        mapRequest.put("server_stream_cnt", configDTO.getServer_stream_cnt());
        return mapRequest;
    }

    public Map<String, Object> getTcpIpStackConfig(TcpIpConfigSetDTO configDTO) {
        String interfaceId = configDTO.getInterfaceId();
        TcpIpConfigSetDTO.DynamicIGConfig dynamicConfig = new TcpIpConfigSetDTO.DynamicIGConfig();
        dynamicConfig.setMac_addr(configDTO.getMac_addr());
        dynamicConfig.setPromiscuous(configDTO.getPromiscuous());
        dynamicConfig.setServer_ip_list(configDTO.getServer_ip_list());
        dynamicConfig.setTcp_ulp_listen_port(configDTO.getTcp_ulp_listen_port());
        dynamicConfig.setTcp_ulp_name(configDTO.getTcp_ulp_name());
        dynamicConfig.setTcpip_stack_on(configDTO.getTcpip_stack_on());
        configDTO.getIgConfigMap().put(interfaceId, dynamicConfig);
        return configDTO.getIgConfigMap();
    }

    public Map<String, Object> getTcpIpStackGlobal(TcpIpGlobalCfgDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("tcp_default_mss", configDTO.getTcp_default_mss());
        return mapRequest;
    }

    public Map<String, Object> getDnsConfig(DnsConfigAgeDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
//        mapRequest.put("domain_name", configDTO.getDomain_name());
        if (configDTO.getAging_time() != null ) {
            mapRequest.put("aging_time", configDTO.getAging_time());
        }
        return mapRequest;
    }

    public Map<String, Object> getDnsSync(DnsSyncDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("sync_status", configDTO.getSync_status());
        mapRequest.put("sync_time", configDTO.getSync_time());
        return mapRequest;
    }

    public Map<String, Object> getTcpEncapConfigIntf(TcpEncapConfigIntfListDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("passthrough_server_id", configDTO.getPassthrough_server_id());
        mapRequest.put("passthrough_intf", configDTO.getPassthrough_intf());
        mapRequest.put("server_on", configDTO.getServer_on());
        mapRequest.put("listen_port", configDTO.getListen_port());
        return mapRequest;
    }

//    public Map<String, Object> getFlowRegexConfig(FlowRegexConfigDTO configDTO) {
//        Map<String, Object> mapRequest = new HashMap<>();
//
//        System.out.println("map reuq"+mapRequest+","+configDTO);
//
//        mapRequest.put("flow_timeout", configDTO.getFlow_timeout());
//        mapRequest.put("cache_max_num", configDTO.getCache_max_num());
//        return mapRequest;
//    }


    public Map<String, Object> getFlowRegexConfig(FlowRegexConfigDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();

        // Only put non-null values in the map
        if (configDTO.getFlow_timeout() != null) {
            mapRequest.put("flow_timeout", configDTO.getFlow_timeout());
        }
        if (configDTO.getCache_max_num() != null) {
            mapRequest.put("cache_max_num", configDTO.getCache_max_num());
        }

        System.out.println("map request: " + mapRequest + ", FlowRegexConfigDTO: " + configDTO);
        return mapRequest;
    }


    public Map<String, Object> getGtpv2Config(Gtpv2ConfigDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("gtpv2_enable", configDTO.getGtpv2_enable());
        return mapRequest;
    }

    public Map<String, Object> getSfrsyslogConfig(SfrsyslogConfigDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("rsyslog_config", configDTO.getRsyslog_config());
        return mapRequest;
    }

    public Map<String, Object> getSipConfig(SipConfigDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("sip_decode_switch", configDTO.getSip_decode_switch());
        mapRequest.put("sip_unidirectional_assoc_switch", configDTO.getSip_unidirectional_assoc_switch());
        return mapRequest;
    }

    public Map<String, Object> getGreConfig(GreConfigDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("gre_ppp_eth_enable", configDTO.getGre_ppp_eth_enable());
        return mapRequest;
    }



//    public Map<String, Object> getAclConfigRuleMap(AclConfigRuleMapDTO configDTO) {
//        // Create the map to store the request data
//        Map<String, Object> mapRequest = new HashMap<>();
//
//        // Add dynamic ACL group configuration
//        Map<String, AclConfigRuleMapListDTO> aclGroups = configDTO.getAclGroups();
//        Map<String, Object> aclGroupMap = new HashMap<>();
//
//        // Iterate over the dynamic ACL groups and add them to the request map
//        for (Map.Entry<String, AclConfigRuleMapListDTO> entry : aclGroups.entrySet()) {
//            String groupName = entry.getKey();
//            AclConfigRuleMapListDTO aclGroupDTO = entry.getValue();
//
//            // Convert AclConfigRuleMapListDTO into a map
//            Map<String, Object> groupDetails = aclGroupDTO.getGroupDetails();
//
//            // Rename "Priority" to "priority" in the group details
//            if (groupDetails.containsKey("Priority")) {
//                List<String> priorities = (List<String>) groupDetails.get("Priority");
//                groupDetails.remove("Priority");
//                groupDetails.put("priority", priorities);
//            }
//
//            // Add match_mode to the group details (assuming you have it set somewhere in the DTO)
//            String matchMode = aclGroupDTO.getMatchMode(); // Make sure to create a getMatchMode() method
//            if (matchMode != null) {
//                groupDetails.put("match_mode", matchMode);
//            }
//
//            // Add the updated group details to the aclGroupMap
//            aclGroupMap.put(groupName, groupDetails);
//        }
//
//        // Add the dynamic groups to the main map request
//        mapRequest.putAll(aclGroupMap);
//
//        return mapRequest;
//    }



    public Map<String, Object> getAclConfigRuleMap(AclConfigRuleMapDTO configDTO) {
        // Create the map to store the request data
        Map<String, Object> mapRequest = new HashMap<>();

        // Add dynamic ACL group configuration
        Map<String, AclConfigRuleMapListDTO> aclGroups = configDTO.getAclGroups();

        // Iterate over the dynamic ACL groups and add them to the request map
        for (Map.Entry<String, AclConfigRuleMapListDTO> entry : aclGroups.entrySet()) {
            String groupName = entry.getKey();
            AclConfigRuleMapListDTO aclGroupDTO = entry.getValue();

            // Create a new map to hold transformed group details
            Map<String, Object> transformedGroupDetails = new HashMap<>();

            // Handle priority
            if (aclGroupDTO.getPriority() != null) {
                transformedGroupDetails.put("priority", aclGroupDTO.getPriority());
            }

            // Handle match mode
            if (aclGroupDTO.getMatch_mode() != null) {
                transformedGroupDetails.put("match_mode", aclGroupDTO.getMatch_mode());
            }

            // Add the transformed details to the main request map
            mapRequest.put(groupName, transformedGroupDetails);
        }

        return mapRequest;
    }


    public Map<String, Object> getVideoIpManage(DnsConfigAgeDTO configDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("aging_time", configDTO.getAging_time());


        return mapRequest;
    }


/*    public Map<String, Object> getIngressConfig(IngressConfigDTO configDTO) {
        return null;
    }*/
}
