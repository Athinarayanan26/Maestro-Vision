package com.gsnms.server.dto.advanceResponse.license;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;
public class LicenseRawTextDTO {

    @JsonProperty(value = "Acl Max Rule Pg")
    private Object acl_max_rule_pg;

    @JsonProperty(value = "Acl Regex Pool Size")
    private Object acl_regex_pool_size;

    @JsonProperty(value = "Combined Regex Rule Limit")
    private Object combined_regex_rule_limit;

    @JsonProperty(value = "Combined Rule Limit")
    private Object combined_rule_limit;

    @JsonProperty(value = "Cpu Header Rule Limit")
    private Object cpu_header_rule_limit;

    @JsonProperty(value = "Cryto Dev Init Switch")
    private Object cryto_dev_init_swtich;

    @JsonProperty(value = "Deduplication Hash Size")
    private Object deduplication_hash_size;

    @JsonProperty(value = "Deduplication Pool Size")
    private Object deduplication_pool_size;

    @JsonProperty(value = "Device Type")
    private String device_type;

    @JsonProperty(value = "Dns Domain Hash Size")
    private Object dns_domain_hash_size;

    @JsonProperty(value = "Dns Domain Pool Size")
    private Object dns_domain_pool_size;

    @JsonProperty(value = "Dpdk Tm Group Cnt")
    private Object dpdk_tm_group_cnt;

    @JsonProperty(value = "Dpdk Tm Max Drv Pool")
    private Object dpdk_tm_max_drv_pool;

    @JsonProperty(value = "Due Time")
    private Object due_time;

    @JsonProperty(value = "Func Action Node Add Cpu Vlan")
    private Object func_action_node_add_cpu_vlan;

    @JsonProperty(value = "Func Action Node Add Mac Tag")
    private Object func_action_node_add_mac_tag;

    @JsonProperty(value = "Func Action Node Add Tenant Tag")
    private Object func_action_node_add_tenant_tag;

    @JsonProperty(value = "Func Action Node Add Vlan")
    private Object func_action_node_add_vlan;

    @JsonProperty(value = "Func Action Node Desensitization")
    private Object func_action_node_desensitization;

    @JsonProperty(value = "Func Action Node Designated Strip")
    private Object func_action_node_designated_strip;

    @JsonProperty(value = "Func Action Node Edit Mac")
    private Object func_action_node_edit_mac;

    @JsonProperty(value = "Func Action Node Erspan Encapsulation")
    private Object func_action_node_erspan_encapsulation;

    @JsonProperty(value = "Func Action Node Gre Encapsulation")
    private Object func_action_node_gre_encapsulation;

    @JsonProperty(value = "Func Action Node Refill Dmac Hash")
    private Object func_action_node_refill_dmac_hash;

    @JsonProperty(value = "Func Action Node Remove Tunnel Header Gre")
    private Object func_action_node_remove_tunnel_header_gre;

    @JsonProperty(value = "Func Action Node Remove Tunnel Header Gre Update Crc")
    private Object func_action_node_remove_tunnel_header_gre_update_crc;

    @JsonProperty(value = "Func Action Node Remove Tunnel Header Mpls")
    private Object func_action_node_remove_tunnel_header_mpls;

    @JsonProperty(value = "Func Action Node Remove Tunnel Header Vlan")
    private Object func_action_node_remove_tunnel_header_vlan;

    @JsonProperty(value = "Func Action Node Remove Tunnel Header Vxlan")
    private Object func_action_node_remove_tunnel_header_vxlan;

    @JsonProperty(value = "Func Action Node Sample Output")
    private Object func_action_node_sample_output;

    @JsonProperty(value = "Func Action Node Slice")
    private Object func_action_node_slice;

    @JsonProperty(value = "Func Action Node Time Stamping")
    private Object func_action_node_time_stamping;

    @JsonProperty(value = "Func Action Node Vxlan Encapsulation")
    private Object func_action_node_vxlan_encapsulation;

    @JsonProperty(value = "Func Cluster Mode Support")
    private Object func_cluster_mode_support;

    @JsonProperty(value = "Func Deduplication")
    private Object func_deduplication;

    @JsonProperty(value = "Func Dpdk Tm")
    private Object func_dpdk_tm;

    @JsonProperty(value = "Func Flow Regex")
    private Object func_flow_regex;

    @JsonProperty(value = "Func Netflow")
    private Object func_netflow;

    @JsonProperty(value = "Func Sflow")
    private Object func_sflow;

    @JsonProperty(value = "Func Sfrte Acl Combined")
    private Object func_sfrte_acl_combined;

    @JsonProperty(value = "Func Sfrte Acl L2")
    private Object func_sfrte_acl_l2;

    @JsonProperty(value = "Func Sfrte Acl Tuple")
    private Object func_sfrte_acl_tuple;

    @JsonProperty(value = "Func Ssl")
    private Object func_ssl;

    @JsonProperty(value = "Func Ssl Concatenation")
    private Object func_ssl_concatenation;

    @JsonProperty(value = "Func Tcp Encap")
    private Object func_tcp_encap;

    @JsonProperty(value = "Func Tcp Reass")
    private Object func_tcp_reass;

    @JsonProperty(value = "Func Tcpip Stack")
    private Object func_tcpip_stack;

    @JsonProperty(value = "Func Vide Traf Ident")
    private Object func_vide_traf_ident;

    @JsonProperty(value = "Http Pool Size")
    private Object http_pool_size;

    @JsonProperty(value = "Huge Pkt Pool Size")
    private Object huge_pkt_pool_size;

    @JsonProperty(value = "Hw Sequence")
    private Object hw_sequence;

    @JsonProperty(value = "Imsi Rule Limit")
    private Object imsi_rule_limit;

    @JsonProperty(value = "Ip Reass Hash Size")
    private Object ip_reass_hash_size;

    @JsonProperty(value = "Ip Reass Pool Size")
    private Object ip_reass_pool_size;

    @JsonProperty(value = "Ipset4 Hash Size")
    private Object ipset4_hash_size;

    @JsonProperty(value = "Ipset4 Rule Limit")
    private Object ipset4_rule_limit;

    @JsonProperty(value = "Ipset6 Hash Size")
    private Object ipset6_hash_size;

    @JsonProperty(value = "Ipset6 Rule Limit")
    private Object ipset6_rule_limit;

    @JsonProperty(value = "L2 Rule Limit")
    private Object l2_rule_limit;

    @JsonProperty(value = "Last Using Time")
    private Object last_using_time;

    @JsonProperty(value = "License Gen Time")
    private Object license_gen_time;

    @JsonProperty(value = "License Type")
    private Object license_type;

    @JsonProperty(value = "Mbuf Pool Size")
    private Object mbuf_pool_size;

    @JsonProperty(value = "Mem Acl Ase Size")
    private Object mem_acl_ase_size;

    @JsonProperty(value = "Mem Hs Size")
    private Object mem_hs_size;

    @JsonProperty(value = "Mem Hugepg Cnt")
    private Object mem_hugepg_cnt;

    @JsonProperty(value = "Mem Sf Mem Size")
    private Object mem_sf_mem_size;

    @JsonProperty(value = "Mem Socket Mem")
    private Object mem_socket_mem;

    @JsonProperty(value = "Netflow Pool Size")
    private Object netflow_pool_size;

    @JsonProperty(value = "Netflow Queue Size")
    private Object netflow_queue_size;

    @JsonProperty(value = "Pkt Wdata Pool Size")
    private Object pkt_wdata_pool_size;

    @JsonProperty(value = "Pktlen Rule Limit")
    private Object pktlen_rule_limit;

    @JsonProperty(value = "Regex Rule Limit")
    private Object regex_rule_limit;

    @JsonProperty(value = "Rtp Rtcp Assoc Hash Size")
    private Object rtp_rtcp_assoc_hash_size;

    @JsonProperty(value = "Rtp Rtcp Assoc Pool Size")
    private Object rtp_rtcp_assoc_pool_size;

    @JsonProperty(value = "Sf Flow Hash Size")
    private Object sf_flow_hash_size;

    @JsonProperty(value = "Sf Flow Pool Size")
    private Object sf_flow_pool_size;

    @JsonProperty(value = "Sflow Queue Size")
    private Object sflow_queue_size;

    @JsonProperty(value = "Sip Assoc Hash Size")
    private Object sip_assoc_hash_size;

    @JsonProperty(value = "Sip Assoc Pool Size")
    private Object sip_assoc_pool_size;

    @JsonProperty(value = "Ssl Cache Pool Size")
    private Object ssl_cache_pool_size;

    @JsonProperty(value = "Ssl Decrypt Pool Size")
    private Object ssl_decrypt_pool_size;

    @JsonProperty(value = "Ssl Session Pool Size")
    private Object ssl_session_pool_size;

    @JsonProperty(value = "Tcp Reass Pool Size")
    private Object tcp_reass_pool_size;

    @JsonProperty(value = "Tcpflag Rule Limit")
    private Object tcpflag_rule_limit;

    @JsonProperty(value = "Tcpip S Arp Entry Cnt")
    private Object tcpip_s_arp_entry_cnt;

    @JsonProperty(value = "Tcpip S Conn Retry Max Cnt")
    private Object tcpip_s_conn_retry_max_cnt;

    @JsonProperty(value = "Tcpip S One Loop Cnt")
    private Object tcpip_s_one_loop_cnt;

    @JsonProperty(value = "Tcpip S Tcp Rxtx Buf Size")
    private Object tcpip_s_tcp_rxtx_buf_size;

    @JsonProperty(value = "Tcpip S Tcp Stream Cnt")
    private Object tcpip_s_tcp_stream_cnt;

    @JsonProperty(value = "Tcpip S Tcp Timeout")
    private Object tcpip_s_tcp_timeout;

    @JsonProperty(value = "Tcpip S Tcp Timewait")
    private Object tcpip_s_tcp_timewait;

    @JsonProperty(value = "Timer Info Pool Size")
    private Object timer_info_pool_size;

    @JsonProperty(value = "Tuple4 Rule Limit")
    private Object tuple4_rule_limit;

    @JsonProperty(value = "Tuple6 Rule Limit")
    private Object tuple6_rule_limit;

    @JsonProperty(value = "Url Rule Limit")
    private Object url_rule_limit;

    @JsonProperty(value = "Web Language")
    private Object web_language;

    @JsonProperty(value = "Func Action Node Add Cpu Header")
    private Object func_action_node_add_cpu_header;

    @JsonProperty(value = "Func Action Node Add Cpu Pbb")
    private Object func_action_node_add_cpu_pbb;

    @JsonProperty(value = "Product Id")
    private String product_id;

    public LicenseRawTextDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.acl_max_rule_pg = stringObjectMap.getOrDefault("acl_max_rule_pg", "");
        this.acl_regex_pool_size = stringObjectMap.getOrDefault("acl_regex_pool_size", "");
        this.combined_regex_rule_limit = stringObjectMap.getOrDefault("combined_regex_rule_limit", "");
        this.combined_rule_limit = stringObjectMap.getOrDefault("combined_rule_limit", "");
        this.cpu_header_rule_limit = stringObjectMap.getOrDefault("cpu_header_rule_limit", "");
        this.cryto_dev_init_swtich = stringObjectMap.getOrDefault("cryto_dev_init_swtich", "");
        this.deduplication_hash_size = stringObjectMap.getOrDefault("deduplication_hash_size", "");
        this.deduplication_pool_size = stringObjectMap.getOrDefault("deduplication_pool_size", "");
        this.device_type = stringObjectMap.containsKey("device_type") ?advanceCommonUtils.convertToString(stringObjectMap.get("device_type")) : "";
        this.dns_domain_hash_size = stringObjectMap.getOrDefault("dns_domain_hash_size", "");
        this.dns_domain_pool_size = stringObjectMap.getOrDefault("dns_domain_pool_size", "");
        this.dpdk_tm_group_cnt = stringObjectMap.getOrDefault("dpdk_tm_group_cnt", "");
        this.dpdk_tm_max_drv_pool = stringObjectMap.getOrDefault("dpdk_tm_max_drv_pool", "");
        this.due_time = stringObjectMap.getOrDefault("due_time", "");
        this.func_action_node_add_cpu_vlan = stringObjectMap.getOrDefault("func_action_node_add_cpu_vlan", "");
        this.func_action_node_add_mac_tag = stringObjectMap.getOrDefault("func_action_node_add_mac_tag", "");
        this.func_action_node_add_tenant_tag = stringObjectMap.getOrDefault("func_action_node_add_tenant_tag", "");
        this.func_action_node_add_vlan = stringObjectMap.getOrDefault("func_action_node_add_vlan", "");
        this.func_action_node_desensitization = stringObjectMap.getOrDefault("func_action_node_desensitization", "");
        this.func_action_node_designated_strip = stringObjectMap.getOrDefault("func_action_node_designated_strip", "");
        this.func_action_node_edit_mac = stringObjectMap.getOrDefault("func_action_node_edit_mac", "");
        this.func_action_node_erspan_encapsulation = stringObjectMap.getOrDefault("func_action_node_erspan_encapsulation", "");
        this.func_action_node_gre_encapsulation = stringObjectMap.getOrDefault("func_action_node_gre_encapsulation", "");
        this.func_action_node_refill_dmac_hash = stringObjectMap.getOrDefault("func_action_node_refill_dmac_hash", "");
        this.func_action_node_remove_tunnel_header_gre = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_gre", "");
        this.func_action_node_remove_tunnel_header_gre_update_crc = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_gre_update_crc", "");
        this.func_action_node_remove_tunnel_header_mpls = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_mpls", "");
        this.func_action_node_remove_tunnel_header_vlan = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_vlan", "");
        this.func_action_node_remove_tunnel_header_vxlan = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_vxlan", "");
        this.func_action_node_sample_output = stringObjectMap.getOrDefault("func_action_node_sample_output", "");
        this.func_action_node_slice = stringObjectMap.getOrDefault("func_action_node_slice", "");
        this.func_action_node_time_stamping = stringObjectMap.getOrDefault("func_action_node_time_stamping", "");
        this.func_action_node_vxlan_encapsulation = stringObjectMap.getOrDefault("func_action_node_vxlan_encapsulation", "");
        this.func_cluster_mode_support = stringObjectMap.getOrDefault("func_cluster_mode_support", "");
        this.func_deduplication = stringObjectMap.getOrDefault("func_deduplication", "");
        this.func_dpdk_tm = stringObjectMap.getOrDefault("func_dpdk_tm", "");
        this.func_flow_regex = stringObjectMap.getOrDefault("func_flow_regex", "");
        this.func_netflow = stringObjectMap.getOrDefault("func_netflow", "");
        this.func_sflow = stringObjectMap.getOrDefault("func_sflow", "");
        this.func_sfrte_acl_combined = stringObjectMap.getOrDefault("func_sfrte_acl_combined", "");
        this.func_sfrte_acl_l2 = stringObjectMap.getOrDefault("func_sfrte_acl_l2", "");
        this.func_sfrte_acl_tuple = stringObjectMap.getOrDefault("func_sfrte_acl_tuple", "");
        this.func_ssl = stringObjectMap.getOrDefault("func_ssl", "");
        this.func_ssl_concatenation = stringObjectMap.getOrDefault("func_ssl_concatenation", "");
        this.func_tcp_encap = stringObjectMap.getOrDefault("func_tcp_encap", "");
        this.func_tcp_reass = stringObjectMap.getOrDefault("func_tcp_reass", "");
        this.func_tcpip_stack = stringObjectMap.getOrDefault("func_tcpip_stack", "");
        this.func_vide_traf_ident = stringObjectMap.getOrDefault("func_vide_traf_ident", "");
        this.http_pool_size = stringObjectMap.getOrDefault("http_pool_size", "");
        this.huge_pkt_pool_size = stringObjectMap.getOrDefault("huge_pkt_pool_size", "");
        this.hw_sequence = stringObjectMap.getOrDefault("hw_sequence", "");
        this.imsi_rule_limit = stringObjectMap.getOrDefault("imsi_rule_limit", "");
        this.ip_reass_hash_size = stringObjectMap.getOrDefault("ip_reass_hash_size", "");
        this.ip_reass_pool_size = stringObjectMap.getOrDefault("ip_reass_pool_size", "");
        this.ipset4_hash_size = stringObjectMap.getOrDefault("ipset4_hash_size", "");
        this.ipset4_rule_limit = stringObjectMap.getOrDefault("ipset4_rule_limit", "");
        this.ipset6_hash_size = stringObjectMap.getOrDefault("ipset6_hash_size", "");
        this.ipset6_rule_limit = stringObjectMap.getOrDefault("ipset6_rule_limit", "");
        this.l2_rule_limit = stringObjectMap.getOrDefault("l2_rule_limit", "");
        this.last_using_time = stringObjectMap.getOrDefault("last_using_time", "");
        this.license_gen_time = stringObjectMap.getOrDefault("license_gen_time", "");
        this.license_type = stringObjectMap.getOrDefault("license_type", "");
        this.mbuf_pool_size = stringObjectMap.getOrDefault("mbuf_pool_size", "");
        this.mem_acl_ase_size = stringObjectMap.getOrDefault("mem_acl_ase_size", "");
        this.mem_hs_size = stringObjectMap.getOrDefault("mem_hs_size", "");
        this.mem_hugepg_cnt = stringObjectMap.getOrDefault("mem_hugepg_cnt", "");
        this.mem_sf_mem_size = stringObjectMap.getOrDefault("mem_sf_mem_size", "");
        this.mem_socket_mem = stringObjectMap.getOrDefault("mem_socket_mem", "");
        this.netflow_pool_size = stringObjectMap.getOrDefault("netflow_pool_size", "");
        this.netflow_queue_size = stringObjectMap.getOrDefault("netflow_queue_size", "");
        this.pkt_wdata_pool_size = stringObjectMap.getOrDefault("pkt_wdata_pool_size", "");
        this.pktlen_rule_limit = stringObjectMap.getOrDefault("pktlen_rule_limit", "");
        this.regex_rule_limit = stringObjectMap.getOrDefault("regex_rule_limit", "");
        this.rtp_rtcp_assoc_hash_size = stringObjectMap.getOrDefault("rtp_rtcp_assoc_hash_size", "");
        this.rtp_rtcp_assoc_pool_size = stringObjectMap.getOrDefault("rtp_rtcp_assoc_pool_size", "");
        this.sf_flow_hash_size = stringObjectMap.getOrDefault("sf_flow_hash_size", "");
        this.sf_flow_pool_size = stringObjectMap.getOrDefault("sf_flow_pool_size", "");
        this.sflow_queue_size = stringObjectMap.getOrDefault("sflow_queue_size", "");
        this.sip_assoc_hash_size = stringObjectMap.getOrDefault("sip_assoc_hash_size", "");
        this.sip_assoc_pool_size = stringObjectMap.getOrDefault("sip_assoc_pool_size", "");
        this.ssl_cache_pool_size = stringObjectMap.getOrDefault("ssl_cache_pool_size", "");
        this.ssl_decrypt_pool_size = stringObjectMap.getOrDefault("ssl_decrypt_pool_size", "");
        this.ssl_session_pool_size = stringObjectMap.getOrDefault("ssl_session_pool_size", "");
        this.tcp_reass_pool_size = stringObjectMap.getOrDefault("tcp_reass_pool_size", "");
        this.tcpflag_rule_limit = stringObjectMap.getOrDefault("tcpflag_rule_limit", "");
        this.tcpip_s_arp_entry_cnt = stringObjectMap.getOrDefault("tcpip_s_arp_entry_cnt", "");
        this.tcpip_s_conn_retry_max_cnt = stringObjectMap.getOrDefault("tcpip_s_conn_retry_max_cnt", "");
        this.tcpip_s_one_loop_cnt = stringObjectMap.getOrDefault("tcpip_s_one_loop_cnt", "");
        this.tcpip_s_tcp_rxtx_buf_size = stringObjectMap.getOrDefault("tcpip_s_tcp_rxtx_buf_size", "");
        this.tcpip_s_tcp_stream_cnt = stringObjectMap.getOrDefault("tcpip_s_tcp_stream_cnt", "");
        this.tcpip_s_tcp_timeout = stringObjectMap.getOrDefault("tcpip_s_tcp_timeout", "");
        this.tcpip_s_tcp_timewait = stringObjectMap.getOrDefault("tcpip_s_tcp_timewait", "");
        this.timer_info_pool_size = stringObjectMap.getOrDefault("timer_info_pool_size", "");
        this.tuple4_rule_limit = stringObjectMap.getOrDefault("tuple4_rule_limit", "");
        this.tuple6_rule_limit = stringObjectMap.getOrDefault("tuple6_rule_limit", "");
        this.url_rule_limit = stringObjectMap.getOrDefault("url_rule_limit", "");
        this.web_language = stringObjectMap.getOrDefault("web_language", "");
        this.func_action_node_add_cpu_header = stringObjectMap.getOrDefault("func_action_node_add_cpu_header", "");
        this.func_action_node_add_cpu_pbb = stringObjectMap.getOrDefault("func_action_node_add_cpu_pbb", "");
        this.product_id = stringObjectMap.containsKey("product_id") ?advanceCommonUtils.convertToString(stringObjectMap.get("product_id")) : "";

    }

}
