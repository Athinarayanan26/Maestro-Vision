package com.gsnms.server.utils;

import com.gsnms.server.dto.advancePacketBroker.ConfigSflowStatInterface;
import com.gsnms.server.dto.advancePacketBroker.ConfigureNetflowConfigDTO;
import com.gsnms.server.dto.advancePacketBroker.ConfigureSflowConfigDTO;
import com.gsnms.server.dto.advancePacketBroker.ConfigureSflowConfigInterfaceDTO;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class MapRequestUtils {

    public static Map<String, Object> getInterfaceConfig(ConfigureSflowConfigInterfaceDTO sflowConfigDTO) {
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

    public Map<String, Object> getConfig(ConfigureSflowConfigDTO configureSflowConfigDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("src_ip", configureSflowConfigDTO.getSrcIp());  // Add the src_ip to the mapRequest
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

    public Map<String, Object> getNetflowConfig(ConfigureNetflowConfigDTO netflowConfigDTO) {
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
}
