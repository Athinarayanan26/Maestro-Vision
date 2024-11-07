package com.gsnms.server.dto.advanceResponse.license;

import java.util.HashMap;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigInterfaceDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressIngressConfigDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressIpReassConfigDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class LicenseAllDTO {


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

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

    @JsonProperty(value = "Func Action Node Add Cpu Header")
    private Object func_action_node_add_cpu_header;

    @JsonProperty(value = "Func Action Node Add Cpu Pbb")
    private Object func_action_node_add_cpu_pbb;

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
    private Object func_action_node_vxlan_encapsula_tion;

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

    @JsonProperty(value = "Imsi Hash Size")
    private Object imsi_hash_size;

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

    @JsonProperty(value = "License Gen Time")
    private Object license_gen_time;

    @JsonProperty(value = "License Type")
    private Object license_type;

    @JsonProperty(value = "Master Timeout Sec")
    private Object master_timeout_sec;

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

//    @JsonProperty(value = "Product Id")
//    private Object product_id;

    @JsonProperty(value = "Product Id")
    private LicenseAllDTO product_id;

    @JsonProperty(value = "Regex Rule Limit")
    private Object regex_rule_limit;

    @JsonProperty(value = "Rtp Rtcp Assoc Hash Size")
    private Object rtp_rtcp_assoc_hash_size;

    @JsonProperty(value = "Rtp Rtcp Assoc Pool Size")
    private Object rtp_rtcp_assoc_pool_size;

    @JsonProperty(value = "Sf Asec Max Mem")
    private Object sf_asec_max_mem;

    @JsonProperty(value = "Sf Asec Timeout")
    private Object sf_asec_timeout;

    @JsonProperty(value = "Sf Flow Hash Size")
    private Object sf_flow_hash_size;

    @JsonProperty(value = "Sf Flow Pool Size")
    private Object sf_flow_pool_size;

    @JsonProperty(value = "Sflow Queue Size")
    private Object sflow_queue_size;

    @JsonProperty(value = "Sfrte Acl Mem Mb Limit")
    private Object sfrte_acl_mem_mb_limit;

    @JsonProperty(value = "Sfrte Acl Time S Limit")
    private Object sfrte_acl_time_s_limit;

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

    @JsonProperty(value = "Tcp Encap Heart Beat Ms")
    private Object tcp_encap_heart_beat_ms;

    @JsonProperty(value = "Tcp Encap Max Client S Cnt")
    private Object tcp_encap_max_client_s_cnt;

    @JsonProperty(value = "Tcp Encap Max Server S Cnt")
    private Object tcp_encap_max_server_s_cnt;

    @JsonProperty(value = "Tcp Encap Pkt Queue Len")
    private Object tcp_encap_pkt_queue_len;

    @JsonProperty(value = "Tcp Encap Reconn Time")
    private Object tcp_encap_reconn_time;

    @JsonProperty(value = "Tcp Reass Pool Size")
    private Object tcp_reass_pool_size;

    @JsonProperty(value = "Tcpflag Hash Size")
    private Object tcpflag_hash_size;

    @JsonProperty(value = "Tcpflag Rule Limit")
    private Object tcpflag_rule_limit;

    @JsonProperty(value = "Tcpip S Arp Entry Cnt")
    private Object tcpip_s_arp_entry_cnt;

    @JsonProperty(value = "Tcpip S Conn Retry Max Cnt")
    private Object tcpip_s_conn_retry_max_cnt;

    @JsonProperty(value = "Tcpip S One Loop Cnt")
    private Object tcpip_s_one_loop_cnt;

    @JsonProperty(value = "Tcpip S Tcp Rto Time")
    private Object tcpip_s_tcp_rto_time;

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

    @JsonProperty(value = "Url Hash Size")
    private Object url_hash_size;

    @JsonProperty(value = "Url Rule Limit")
    private Object url_rule_limit;

    @JsonProperty(value = "Web Language")
    private Object web_language;

    @JsonProperty(value = "Worker Timeout Sec")
    private Object worker_timeout_sec;

    @JsonProperty(value = "Func Action Node Remove Tunnel Header Dce")
    private Object func_action_node_remove_tunnel_header_dce;

    // Constructor to set default values
    public LicenseAllDTO(Map<String, Object> stringObjectMap) {
        this.acl_max_rule_pg = stringObjectMap.getOrDefault("acl_max_rule_pg", "");
        this.acl_regex_pool_size = stringObjectMap.getOrDefault("acl_regex_pool_size", "");
        this.combined_regex_rule_limit = stringObjectMap.getOrDefault("combined_regex_rule_limit", "");
        this.combined_rule_limit = stringObjectMap.getOrDefault("combined_rule_limit", "");
        this.cpu_header_rule_limit = stringObjectMap.getOrDefault("cpu_header_rule_limit", "");
        this.cryto_dev_init_swtich = stringObjectMap.getOrDefault("cryto_dev_init_swtich", "");
        this.deduplication_hash_size = stringObjectMap.getOrDefault("deduplication_hash_size", "");
        this.deduplication_pool_size = stringObjectMap.getOrDefault("deduplication_pool_size", "");
        this.dns_domain_hash_size = stringObjectMap.getOrDefault("dns_domain_hash_size", "");
        this.dns_domain_pool_size = stringObjectMap.getOrDefault("dns_domain_pool_size", "");
        this.dpdk_tm_group_cnt = stringObjectMap.getOrDefault("dpdk_tm_group_cnt", "");
        this.dpdk_tm_max_drv_pool = stringObjectMap.getOrDefault("dpdk_tm_max_drv_pool", "");
        this.due_time = stringObjectMap.getOrDefault("due_time", "");
        this.func_action_node_add_cpu_header = stringObjectMap.getOrDefault("func_action_node_add_cpu_header", "1");
        this.func_action_node_add_cpu_pbb = stringObjectMap.getOrDefault("func_action_node_add_cpu_pbb", "1");
        this.func_action_node_add_cpu_vlan = stringObjectMap.getOrDefault("func_action_node_add_cpu_vlan", "1");
        this.func_action_node_add_mac_tag = stringObjectMap.getOrDefault("func_action_node_add_mac_tag", "1");
        this.func_action_node_add_tenant_tag = stringObjectMap.getOrDefault("func_action_node_add_tenant_tag", "1");
        this.func_action_node_add_vlan = stringObjectMap.getOrDefault("func_action_node_add_vlan", "1");
        this.func_action_node_desensitization = stringObjectMap.getOrDefault("func_action_node_desensitization", "1");
        this.func_action_node_designated_strip = stringObjectMap.getOrDefault("func_action_node_designated_strip", "1");
        this.func_action_node_edit_mac = stringObjectMap.getOrDefault("func_action_node_edit_mac", "1");
        this.func_action_node_erspan_encapsulation = stringObjectMap.getOrDefault("func_action_node_erspan_encapsulation", "1");
        this.func_action_node_gre_encapsulation = stringObjectMap.getOrDefault("func_action_node_gre_encapsulation", "1");
        this.func_action_node_refill_dmac_hash = stringObjectMap.getOrDefault("func_action_node_refill_dmac_hash", "1");
        this.func_action_node_remove_tunnel_header_gre = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_gre", "1");
        this.func_action_node_remove_tunnel_header_gre_update_crc = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_gre_update_crc", "1");
        this.func_action_node_remove_tunnel_header_mpls = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_mpls", "1");
        this.func_action_node_remove_tunnel_header_vlan = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_vlan", "1");
        this.func_action_node_remove_tunnel_header_vxlan = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_vxlan", "1");
        this.func_action_node_sample_output = stringObjectMap.getOrDefault("func_action_node_sample_output", "1");
        this.func_action_node_slice = stringObjectMap.getOrDefault("func_action_node_slice", "1");
        this.func_action_node_time_stamping = stringObjectMap.getOrDefault("func_action_node_time_stamping", "1");
        this.func_action_node_vxlan_encapsula_tion = stringObjectMap.getOrDefault("func_action_node_vxlan_encapsula_tion", "1");
        this.func_cluster_mode_support = stringObjectMap.getOrDefault("func_cluster_mode_support", "1");
        this.func_deduplication = stringObjectMap.getOrDefault("func_deduplication", "1");
        this.func_dpdk_tm = stringObjectMap.getOrDefault("func_dpdk_tm", "1");
        this.func_flow_regex = stringObjectMap.getOrDefault("func_flow_regex", "1");
        this.func_netflow = stringObjectMap.getOrDefault("func_netflow", "1");
        this.func_sflow = stringObjectMap.getOrDefault("func_sflow", "1");
        this.func_sfrte_acl_combined = stringObjectMap.getOrDefault("func_sfrte_acl_combined", "1");
        this.func_sfrte_acl_l2 = stringObjectMap.getOrDefault("func_sfrte_acl_l2", "1");
        this.func_sfrte_acl_tuple = stringObjectMap.getOrDefault("func_sfrte_acl_tuple", "1");
        this.func_ssl = stringObjectMap.getOrDefault("func_ssl", "1");
        this.func_ssl_concatenation = stringObjectMap.getOrDefault("func_ssl_concatenation", "1");
        this.func_tcp_encap = stringObjectMap.getOrDefault("func_tcp_encap", "1");
        this.func_tcp_reass = stringObjectMap.getOrDefault("func_tcp_reass", "1");
        this.func_tcpip_stack = stringObjectMap.getOrDefault("func_tcpip_stack", "1");
        this.func_vide_traf_ident = stringObjectMap.getOrDefault("func_vide_traf_ident", "1");
        this.http_pool_size = stringObjectMap.getOrDefault("http_pool_size", "");
        this.huge_pkt_pool_size = stringObjectMap.getOrDefault("huge_pkt_pool_size", "");
        this.hw_sequence = stringObjectMap.getOrDefault("hw_sequence", "");
        this.imsi_hash_size = stringObjectMap.getOrDefault("imsi_hash_size", "");
        this.imsi_rule_limit = stringObjectMap.getOrDefault("imsi_rule_limit", "");
        this.ip_reass_hash_size = stringObjectMap.getOrDefault("ip_reass_hash_size", "");
        this.ip_reass_pool_size = stringObjectMap.getOrDefault("ip_reass_pool_size", "");
        this.ipset4_hash_size = stringObjectMap.getOrDefault("ipset4_hash_size", "");
        this.ipset4_rule_limit = stringObjectMap.getOrDefault("ipset4_rule_limit", "");
        this.ipset6_hash_size = stringObjectMap.getOrDefault("ipset6_hash_size", "");
        this.ipset6_rule_limit = stringObjectMap.getOrDefault("ipset6_rule_limit", "");
        this.l2_rule_limit = stringObjectMap.getOrDefault("l2_rule_limit", "");
        this.license_gen_time = stringObjectMap.getOrDefault("license_gen_time", "");
        this.license_type = stringObjectMap.getOrDefault("license_type", "");
        this.master_timeout_sec = stringObjectMap.getOrDefault("master_timeout_sec", "");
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
        //this.prodocu_id = stringObjectMap.getOrDefault("prodocu_id", "");

//        Map<String, Object> listObj = (Map<String, Object>) stringObjectMap.get("product_id");
//        this.product_id = new LicenseProductDTO(listObj);

        this.regex_rule_limit = stringObjectMap.getOrDefault("regex_rule_limit", "");
        this.rtp_rtcp_assoc_hash_size = stringObjectMap.getOrDefault("rtp_rtcp_assoc_hash_size", "");
        this.rtp_rtcp_assoc_pool_size = stringObjectMap.getOrDefault("rtp_rtcp_assoc_pool_size", "");
        this.sf_asec_max_mem = stringObjectMap.getOrDefault("sf_asec_max_mem", "");
        this.sf_asec_timeout = stringObjectMap.getOrDefault("sf_asec_timeout", "");
        this.sf_flow_hash_size = stringObjectMap.getOrDefault("sf_flow_hash_size", "");
        this.sf_flow_pool_size = stringObjectMap.getOrDefault("sf_flow_pool_size", "");
        this.sflow_queue_size = stringObjectMap.getOrDefault("sflow_queue_size", "");
        this.sfrte_acl_mem_mb_limit = stringObjectMap.getOrDefault("sfrte_acl_mem_mb_limit", "");
        this.sfrte_acl_time_s_limit = stringObjectMap.getOrDefault("sfrte_acl_time_s_limit", "");
        this.sip_assoc_hash_size = stringObjectMap.getOrDefault("sip_assoc_hash_size", "");
        this.sip_assoc_pool_size = stringObjectMap.getOrDefault("sip_assoc_pool_size", "");
        this.ssl_cache_pool_size = stringObjectMap.getOrDefault("ssl_cache_pool_size", "");
        this.ssl_decrypt_pool_size = stringObjectMap.getOrDefault("ssl_decrypt_pool_size", "");
        this.ssl_session_pool_size = stringObjectMap.getOrDefault("ssl_session_pool_size", "");
        this.tcp_encap_heart_beat_ms = stringObjectMap.getOrDefault("tcp_encap_heart_beat_ms", "");
        this.tcp_encap_max_client_s_cnt = stringObjectMap.getOrDefault("tcp_encap_max_client_s_cnt", "");
        this.tcp_encap_max_server_s_cnt = stringObjectMap.getOrDefault("tcp_encap_max_server_s_cnt", "");
        this.tcp_encap_pkt_queue_len = stringObjectMap.getOrDefault("tcp_encap_pkt_queue_len", "");
        this.tcp_encap_reconn_time = stringObjectMap.getOrDefault("tcp_encap_reconn_time", "");
        this.tcp_reass_pool_size = stringObjectMap.getOrDefault("tcp_reass_pool_size", "");
        this.tcpflag_hash_size = stringObjectMap.getOrDefault("tcpflag_hash_size", "");
        this.tcpflag_rule_limit = stringObjectMap.getOrDefault("tcpflag_rule_limit", "");
        this.tcpip_s_arp_entry_cnt = stringObjectMap.getOrDefault("tcpip_s_arp_entry_cnt", "");
        this.tcpip_s_conn_retry_max_cnt = stringObjectMap.getOrDefault("tcpip_s_conn_retry_max_cnt", "");
        this.tcpip_s_one_loop_cnt = stringObjectMap.getOrDefault("tcpip_s_one_loop_cnt", "");
        this.tcpip_s_tcp_rto_time = stringObjectMap.getOrDefault("tcpip_s_tcp_rto_time", "");
        this.tcpip_s_tcp_rxtx_buf_size = stringObjectMap.getOrDefault("tcpip_s_tcp_rxtx_buf_size", "");
        this.tcpip_s_tcp_stream_cnt = stringObjectMap.getOrDefault("tcpip_s_tcp_stream_cnt", "");
        this.tcpip_s_tcp_timeout = stringObjectMap.getOrDefault("tcpip_s_tcp_timeout", "");
        this.tcpip_s_tcp_timewait = stringObjectMap.getOrDefault("tcpip_s_tcp_timewait", "");
        this.timer_info_pool_size = stringObjectMap.getOrDefault("timer_info_pool_size", "");
        this.tuple4_rule_limit = stringObjectMap.getOrDefault("tuple4_rule_limit", "");
        this.tuple6_rule_limit = stringObjectMap.getOrDefault("tuple6_rule_limit", "");
        this.url_hash_size = stringObjectMap.getOrDefault("url_hash_size", "");
        this.url_rule_limit = stringObjectMap.getOrDefault("url_rule_limit", "");
        this.web_language = stringObjectMap.getOrDefault("web_language", "");
        this.worker_timeout_sec = stringObjectMap.getOrDefault("worker_timeout_sec", "");
        this.func_action_node_remove_tunnel_header_dce = stringObjectMap.getOrDefault("func_action_node_remove_tunnel_header_dce", "");
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();


        if (this.acl_max_rule_pg != null) map.put("acl_max_rule_pg", this.acl_max_rule_pg);
        if (this.acl_regex_pool_size != null) map.put("acl_regex_pool_size", this.acl_regex_pool_size);
        if (this.combined_regex_rule_limit != null) map.put("combined_regex_rule_limit", this.combined_regex_rule_limit);
        if (this.combined_rule_limit != null) map.put("combined_rule_limit", this.combined_rule_limit);
        if (this.cpu_header_rule_limit != null) map.put("cpu_header_rule_limit", this.cpu_header_rule_limit);
        if (this.cryto_dev_init_swtich != null) map.put("cryto_dev_init_swtich", this.cryto_dev_init_swtich);
        if (this.deduplication_hash_size != null) map.put("deduplication_hash_size", this.deduplication_hash_size);
        if (this.deduplication_pool_size != null) map.put("deduplication_pool_size", this.deduplication_pool_size);
        if (this.dns_domain_hash_size != null) map.put("dns_domain_hash_size", this.dns_domain_hash_size);
        if (this.dns_domain_pool_size != null) map.put("dns_domain_pool_size", this.dns_domain_pool_size);
        if (this.dpdk_tm_group_cnt != null) map.put("dpdk_tm_group_cnt", this.dpdk_tm_group_cnt);
        if (this.dpdk_tm_max_drv_pool != null) map.put("dpdk_tm_max_drv_pool", this.dpdk_tm_max_drv_pool);
        if (this.due_time != null) map.put("due_time", this.due_time);
        if (this.func_action_node_add_cpu_header != null) map.put("func_action_node_add_cpu_header", this.func_action_node_add_cpu_header);
        if (this.func_action_node_add_cpu_pbb != null) map.put("func_action_node_add_cpu_pbb", this.func_action_node_add_cpu_pbb);
        if (this.func_action_node_add_cpu_vlan != null) map.put("func_action_node_add_cpu_vlan", this.func_action_node_add_cpu_vlan);
        if (this.func_action_node_add_mac_tag != null) map.put("func_action_node_add_mac_tag", this.func_action_node_add_mac_tag);
        if (this.func_action_node_add_tenant_tag != null) map.put("func_action_node_add_tenant_tag", this.func_action_node_add_tenant_tag);
        if (this.func_action_node_add_vlan != null) map.put("func_action_node_add_vlan", this.func_action_node_add_vlan);
        if (this.func_action_node_desensitization != null) map.put("func_action_node_desensitization", this.func_action_node_desensitization);
        if (this.func_action_node_designated_strip != null) map.put("func_action_node_designated_strip", this.func_action_node_designated_strip);
        if (this.func_action_node_edit_mac != null) map.put("func_action_node_edit_mac", this.func_action_node_edit_mac);
        if (this.func_action_node_erspan_encapsulation != null) map.put("func_action_node_erspan_encapsulation", this.func_action_node_erspan_encapsulation);
        if (this.func_action_node_gre_encapsulation != null) map.put("func_action_node_gre_encapsulation", this.func_action_node_gre_encapsulation);
        if (this.func_action_node_refill_dmac_hash != null) map.put("func_action_node_refill_dmac_hash", this.func_action_node_refill_dmac_hash);
        if (this.func_action_node_remove_tunnel_header_gre != null) map.put("func_action_node_remove_tunnel_header_gre", this.func_action_node_remove_tunnel_header_gre);
        if (this.func_action_node_remove_tunnel_header_gre_update_crc != null) map.put("func_action_node_remove_tunnel_header_gre_update_crc", this.func_action_node_remove_tunnel_header_gre_update_crc);
        if (this.func_action_node_remove_tunnel_header_mpls != null) map.put("func_action_node_remove_tunnel_header_mpls", this.func_action_node_remove_tunnel_header_mpls);
        if (this.func_action_node_remove_tunnel_header_vlan != null) map.put("func_action_node_remove_tunnel_header_vlan", this.func_action_node_remove_tunnel_header_vlan);
        if (this.func_action_node_remove_tunnel_header_vxlan != null) map.put("func_action_node_remove_tunnel_header_vxlan", this.func_action_node_remove_tunnel_header_vxlan);
        if (this.func_action_node_sample_output != null) map.put("func_action_node_sample_output", this.func_action_node_sample_output);
        if (this.func_action_node_slice != null) map.put("func_action_node_slice", this.func_action_node_slice);
        if (this.func_action_node_time_stamping != null) map.put("func_action_node_time_stamping", this.func_action_node_time_stamping);
        if (this.func_action_node_vxlan_encapsula_tion != null) map.put("func_action_node_vxlan_encapsula_tion", this.func_action_node_vxlan_encapsula_tion);
        if (this.func_cluster_mode_support != null) map.put("func_cluster_mode_support", this.func_cluster_mode_support);
        if (this.func_deduplication != null) map.put("func_deduplication", this.func_deduplication);
        if (this.func_dpdk_tm != null) map.put("func_dpdk_tm", this.func_dpdk_tm);
        if (this.func_flow_regex != null) map.put("func_flow_regex", this.func_flow_regex);
        if (this.func_netflow != null) map.put("func_netflow", this.func_netflow);
        if (this.func_sflow != null) map.put("func_sflow", this.func_sflow);
        if (this.func_sfrte_acl_combined != null) map.put("func_sfrte_acl_combined", this.func_sfrte_acl_combined);
        if (this.func_sfrte_acl_l2 != null) map.put("func_sfrte_acl_l2", this.func_sfrte_acl_l2);
        if (this.func_sfrte_acl_tuple != null) map.put("func_sfrte_acl_tuple", this.func_sfrte_acl_tuple);
        if (this.func_ssl != null) map.put("func_ssl", this.func_ssl);
        if (this.func_ssl_concatenation != null) map.put("func_ssl_concatenation", this.func_ssl_concatenation);
        if (this.func_tcp_encap != null) map.put("func_tcp_encap", this.func_tcp_encap);
        if (this.func_tcp_reass != null) map.put("func_tcp_reass", this.func_tcp_reass);
        if (this.func_tcpip_stack != null) map.put("func_tcpip_stack", this.func_tcpip_stack);
        if (this.func_vide_traf_ident != null) map.put("func_vide_traf_ident", this.func_vide_traf_ident);
        if (this.http_pool_size != null) map.put("http_pool_size", this.http_pool_size);
        if (this.huge_pkt_pool_size != null) map.put("huge_pkt_pool_size", this.huge_pkt_pool_size);
        if (this.hw_sequence != null) map.put("hw_sequence", this.hw_sequence);
        if (this.imsi_hash_size != null) map.put("imsi_hash_size", this.imsi_hash_size);
        if (this.imsi_rule_limit != null) map.put("imsi_rule_limit", this.imsi_rule_limit);
        if (this.ip_reass_hash_size != null) map.put("ip_reass_hash_size", this.ip_reass_hash_size);
        if (this.ip_reass_pool_size != null) map.put("ip_reass_pool_size", this.ip_reass_pool_size);
        if (this.ipset4_hash_size != null) map.put("ipset4_hash_size", this.ipset4_hash_size);
        if (this.ipset4_rule_limit != null) map.put("ipset4_rule_limit", this.ipset4_rule_limit);
        if (this.ipset6_hash_size != null) map.put("ipset6_hash_size", this.ipset6_hash_size);
        if (this.ipset6_rule_limit != null) map.put("ipset6_rule_limit", this.ipset6_rule_limit);
        if (this.l2_rule_limit != null) map.put("l2_rule_limit", this.l2_rule_limit);
        if (this.license_gen_time != null) map.put("license_gen_time", this.license_gen_time);
        if (this.license_type != null) map.put("license_type", this.license_type);
        if (this.master_timeout_sec != null) map.put("master_timeout_sec", this.master_timeout_sec);
        if (this.mbuf_pool_size != null) map.put("mbuf_pool_size", this.mbuf_pool_size);
        if (this.mem_acl_ase_size != null) map.put("mem_acl_ase_size", this.mem_acl_ase_size);
        if (this.mem_hs_size != null) map.put("mem_hs_size", this.mem_hs_size);
        if (this.mem_hugepg_cnt != null) map.put("mem_hugepg_cnt", this.mem_hugepg_cnt);
        if (this.mem_sf_mem_size != null) map.put("mem_sf_mem_size", this.mem_sf_mem_size);
        if (this.mem_socket_mem != null) map.put("mem_socket_mem", this.mem_socket_mem);
        if (this.netflow_pool_size != null) map.put("netflow_pool_size", this.netflow_pool_size);
        if (this.netflow_queue_size != null) map.put("netflow_queue_size", this.netflow_queue_size);
        if (this.pkt_wdata_pool_size != null) map.put("pkt_wdata_pool_size", this.pkt_wdata_pool_size);
        if (this.pktlen_rule_limit != null) map.put("pktlen_rule_limit", this.pktlen_rule_limit);

        if (this.product_id != null) map.put("product_id", this.product_id.toMap());
        if (this.regex_rule_limit != null) map.put("regex_rule_limit", this.regex_rule_limit);
        if (this.rtp_rtcp_assoc_hash_size != null) map.put("rtp_rtcp_assoc_hash_size", this.rtp_rtcp_assoc_hash_size);
        if (this.rtp_rtcp_assoc_pool_size != null) map.put("rtp_rtcp_assoc_pool_size", this.rtp_rtcp_assoc_pool_size);
        if (this.sf_asec_max_mem != null) map.put("sf_asec_max_mem", this.sf_asec_max_mem);
        if (this.sf_asec_timeout != null) map.put("sf_asec_timeout", this.sf_asec_timeout);
        if (this.sf_flow_hash_size != null) map.put("sf_flow_hash_size", this.sf_flow_hash_size);
        if (this.sf_flow_pool_size != null) map.put("sf_flow_pool_size", this.sf_flow_pool_size);
        if (this.sflow_queue_size != null) map.put("sflow_queue_size", this.sflow_queue_size);
        if (this.sfrte_acl_mem_mb_limit != null) map.put("sfrte_acl_mem_mb_limit", this.sfrte_acl_mem_mb_limit);
        if (this.sfrte_acl_time_s_limit != null) map.put("sfrte_acl_time_s_limit", this.sfrte_acl_time_s_limit);
        if (this.sip_assoc_hash_size != null) map.put("sip_assoc_hash_size", this.sip_assoc_hash_size);
        if (this.sip_assoc_pool_size != null) map.put("sip_assoc_pool_size", this.sip_assoc_pool_size);
        if (this.ssl_cache_pool_size != null) map.put("ssl_cache_pool_size", this.ssl_cache_pool_size);
        if (this.ssl_decrypt_pool_size != null) map.put("ssl_decrypt_pool_size", this.ssl_decrypt_pool_size);
        if (this.ssl_session_pool_size != null) map.put("ssl_session_pool_size", this.ssl_session_pool_size);
        if (this.tcp_encap_heart_beat_ms != null) map.put("tcp_encap_heart_beat_ms", this.tcp_encap_heart_beat_ms);
        if (this.tcp_encap_max_client_s_cnt != null) map.put("tcp_encap_max_client_s_cnt", this.tcp_encap_max_client_s_cnt);
        if (this.tcp_encap_max_server_s_cnt != null) map.put("tcp_encap_max_server_s_cnt", this.tcp_encap_max_server_s_cnt);
        if (this.tcp_encap_pkt_queue_len != null) map.put("tcp_encap_pkt_queue_len", this.tcp_encap_pkt_queue_len);
        if (this.tcp_encap_reconn_time != null) map.put("tcp_encap_reconn_time", this.tcp_encap_reconn_time);
        if (this.tcp_reass_pool_size != null) map.put("tcp_reass_pool_size", this.tcp_reass_pool_size);
        if (this.tcpflag_hash_size != null) map.put("tcpflag_hash_size", this.tcpflag_hash_size);
        if (this.tcpflag_rule_limit != null) map.put("tcpflag_rule_limit", this.tcpflag_rule_limit);
        if (this.tcpip_s_arp_entry_cnt != null) map.put("tcpip_s_arp_entry_cnt", this.tcpip_s_arp_entry_cnt);
        if (this.tcpip_s_conn_retry_max_cnt != null) map.put("tcpip_s_conn_retry_max_cnt", this.tcpip_s_conn_retry_max_cnt);
        if (this.tcpip_s_one_loop_cnt != null) map.put("tcpip_s_one_loop_cnt", this.tcpip_s_one_loop_cnt);
        if (this.tcpip_s_tcp_rto_time != null) map.put("tcpip_s_tcp_rto_time", this.tcpip_s_tcp_rto_time);
        if (this.tcpip_s_tcp_rxtx_buf_size != null) map.put("tcpip_s_tcp_rxtx_buf_size", this.tcpip_s_tcp_rxtx_buf_size);
        if (this.tcpip_s_tcp_stream_cnt != null) map.put("tcpip_s_tcp_stream_cnt", this.tcpip_s_tcp_stream_cnt);
        if (this.tcpip_s_tcp_timeout != null) map.put("tcpip_s_tcp_timeout", this.tcpip_s_tcp_timeout);
        if (this.tcpip_s_tcp_timewait != null) map.put("tcpip_s_tcp_timewait", this.tcpip_s_tcp_timewait);
        if (this.timer_info_pool_size != null) map.put("timer_info_pool_size", this.timer_info_pool_size);
        if (this.tuple4_rule_limit != null) map.put("tuple4_rule_limit", this.tuple4_rule_limit);
        if (this.tuple6_rule_limit != null) map.put("tuple6_rule_limit", this.tuple6_rule_limit);
        if (this.url_hash_size != null) map.put("url_hash_size", this.url_hash_size);
        if (this.url_rule_limit != null) map.put("url_rule_limit", this.url_rule_limit);
        if (this.web_language != null) map.put("web_language", this.web_language);
        if (this.worker_timeout_sec != null) map.put("worker_timeout_sec", this.worker_timeout_sec);
        if (this.func_action_node_remove_tunnel_header_dce != null) map.put("func_action_node_remove_tunnel_header_dce", this.func_action_node_remove_tunnel_header_dce);
        return map;
    }


}
