package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceDeduplicationDTO {
    @JsonProperty(value = "Depth Offset")
    private String depth_offset;

    @JsonProperty(value = "Depth Bytes")
    private String depth_bytes;


    @JsonProperty(value = "Deduplication No Care DSCP")
    private String deduplication_no_care_dscp;

    @JsonProperty(value = "Deduplication No Care Interface")
    private String deduplication_no_care_interface;

    @JsonProperty(value = "Deduplication No Care L2")
    private String deduplication_no_care_l2;

    @JsonProperty(value = "Deduplication No Care MAC")
    private String deduplication_no_care_mac;

    @JsonProperty(value = "Deduplication No Care TCP Flag")
    private String deduplication_no_care_tcp_flag;

    @JsonProperty(value = "Deduplication No Care FCS")
    private String deduplication_no_care_fcs;

    @JsonProperty(value = "Deduplication No Care TTL")
    private String deduplication_no_care_ttl;

    @JsonProperty(value = "Deduplication No Care IPID")
    private String deduplication_no_care_ipid;

    @JsonProperty(value = "Deduplication No Care IP")
    private String deduplication_no_care_ip;

    @JsonProperty(value = "Deduplication No Care SMAC")
    private String deduplication_no_care_smac;

    @JsonProperty(value = "Deduplication No Care DMAC")
    private String deduplication_no_care_dmac;

    @JsonProperty(value = "Deduplication No Care SIP")
    private String deduplication_no_care_sip;

    @JsonProperty(value = "Deduplication No Care DIP")
    private String deduplication_no_care_dip;

    @JsonProperty(value = "Deduplication No Care Sport")
    private String deduplication_no_care_sport;

    @JsonProperty(value = "Deduplication No Care Dport")
    private String deduplication_no_care_dport;

    @JsonProperty(value = "Deduplication No Care L4")
    private String deduplication_no_care_l4;

    @JsonProperty(value = "Deduplication Max Timer Out")
    private String deduplication_max_timer_out;

    @JsonProperty(value = "Deduplication Pool Size")
    private String deduplication_pool_size;

    @JsonProperty(value = "Deduplication Hash Table Size")
    private String deduplication_hash_table_size;

    @JsonProperty(value = "Deduplication Max Node Num")
    private String deduplication_max_node_num;

    public InterfaceDeduplicationDTO(Map<String, Object> deDuplicationConfig) {

        if (deDuplicationConfig != null) {

            this.depth_offset = getStringFromMap(deDuplicationConfig, "depth_offset");
            this.depth_bytes = getStringFromMap(deDuplicationConfig, "depth_bytes");
            this.deduplication_no_care_dscp = getStringFromMap(deDuplicationConfig, "deduplication_no_care_dscp");
            this.deduplication_no_care_interface = getStringFromMap(deDuplicationConfig, "deduplication_no_care_interface");
            this.deduplication_no_care_l2 = getStringFromMap(deDuplicationConfig, "deduplication_no_care_l2");
            this.deduplication_no_care_mac = getStringFromMap(deDuplicationConfig, "deduplication_no_care_mac");
            this.deduplication_no_care_tcp_flag = getStringFromMap(deDuplicationConfig, "deduplication_no_care_tcp_flag");
            this.deduplication_no_care_fcs = getStringFromMap(deDuplicationConfig, "deduplication_no_care_fcs");
            this.deduplication_no_care_ttl = getStringFromMap(deDuplicationConfig, "deduplication_no_care_ttl");
            this.deduplication_no_care_ipid = getStringFromMap(deDuplicationConfig, "deduplication_no_care_ipid");
            this.deduplication_no_care_ip = getStringFromMap(deDuplicationConfig, "deduplication_no_care_ip");
            this.deduplication_no_care_smac = getStringFromMap(deDuplicationConfig, "deduplication_no_care_smac");
            this.deduplication_no_care_dmac = getStringFromMap(deDuplicationConfig, "deduplication_no_care_dmac");
            this.deduplication_no_care_sip = getStringFromMap(deDuplicationConfig, "deduplication_no_care_sip");
            this.deduplication_no_care_dip = getStringFromMap(deDuplicationConfig, "deduplication_no_care_dip");
            this.deduplication_no_care_sport = getStringFromMap(deDuplicationConfig, "deduplication_no_care_sport");
            this.deduplication_no_care_dport = getStringFromMap(deDuplicationConfig, "deduplication_no_care_dport");
            this.deduplication_no_care_l4 = getStringFromMap(deDuplicationConfig, "deduplication_no_care_l4");
            this.deduplication_max_timer_out = getStringFromMap(deDuplicationConfig, "deduplication_max_timer_out");
            this.deduplication_pool_size = getStringFromMap(deDuplicationConfig, "deduplication_pool_size");
            this.deduplication_hash_table_size = getStringFromMap(deDuplicationConfig, "deduplication_hash_table_size");
            this.deduplication_max_node_num = getStringFromMap(deDuplicationConfig, "deduplication_max_node_num");
        } else {
            this.depth_offset = "0";  // Set appropriate default values
//            this.deduplication_enable = "0";  // or null, based on your use case
            this.deduplication_no_care_dscp = "false";
            this.deduplication_no_care_interface = "false";
            this.deduplication_no_care_l2 = "false";
            this.deduplication_no_care_mac = "false";
            this.deduplication_no_care_tcp_flag = "false";
            this.deduplication_no_care_fcs = "false";
            this.deduplication_no_care_ttl = "false";
            this.deduplication_no_care_ipid = "false";
            this.deduplication_no_care_ip = "false";
            this.deduplication_no_care_smac = "false";
            this.deduplication_no_care_dmac = "false";
            this.deduplication_no_care_sip = "false";
            this.deduplication_no_care_dip = "false";
            this.deduplication_no_care_sport = "false";
            this.deduplication_no_care_dport = "false";
            this.deduplication_no_care_l4 = "false";
            this.deduplication_max_timer_out = "false";
            this.deduplication_pool_size = "4,000,000";
            this.deduplication_hash_table_size = "8388608";
            this.deduplication_max_node_num = "33554431";

        }
    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }

    public Object toPutMap() {
        Map<String, Object> map = new HashMap<>();


        if (this.depth_offset != null) {
            map.put("depth_offset", this.depth_offset);
        }

        if (this.deduplication_no_care_dscp != null) {
            map.put("deduplication_no_care_dscp", this.deduplication_no_care_dscp);
        }

        if (this.deduplication_no_care_interface != null) {
            map.put("deduplication_no_care_interface", this.deduplication_no_care_interface);
        }

        if (this.deduplication_no_care_l2 != null) {
            map.put("deduplication_no_care_l2", this.deduplication_no_care_l2);
        }

        if (this.deduplication_no_care_mac != null) {
            map.put("deduplication_no_care_mac", this.deduplication_no_care_mac);
        }

        if (this.deduplication_no_care_tcp_flag != null) {
            map.put("deduplication_no_care_tcp_flag", this.deduplication_no_care_tcp_flag);
        }

        if (this.deduplication_no_care_fcs != null) {
            map.put("deduplication_no_care_fcs", this.deduplication_no_care_fcs);
        }

        if (this.deduplication_no_care_ttl != null) {
            map.put("deduplication_no_care_ttl", this.deduplication_no_care_ttl);
        }

        if (this.deduplication_no_care_ipid != null) {
            map.put("deduplication_no_care_ipid", this.deduplication_no_care_ipid);
        }

        if (this.deduplication_no_care_ip != null) {
            map.put("deduplication_no_care_ip", this.deduplication_no_care_ip);
        }

        if (this.deduplication_no_care_smac != null) {
            map.put("deduplication_no_care_smac", this.deduplication_no_care_smac);
        }

        if (this.deduplication_no_care_dmac != null) {
            map.put("deduplication_no_care_dmac", this.deduplication_no_care_dmac);
        }

        if (this.deduplication_no_care_sip != null) {
            map.put("deduplication_no_care_sip", this.deduplication_no_care_sip);
        }

        if (this.deduplication_no_care_dip != null) {
            map.put("deduplication_no_care_dip", this.deduplication_no_care_dip);
        }

        if (this.deduplication_no_care_sport != null) {
            map.put("deduplication_no_care_sport", this.deduplication_no_care_sport);
        }

        if (this.deduplication_no_care_dport != null) {
            map.put("deduplication_no_care_dport", this.deduplication_no_care_dport);
        }

        if (this.deduplication_no_care_l4 != null) {
            map.put("deduplication_no_care_l4", this.deduplication_no_care_l4);
        }

        if (this.deduplication_max_timer_out != null) {
            map.put("deduplication_max_timer_out", this.deduplication_max_timer_out);
        }

        if (this.deduplication_pool_size != null) {
            map.put("deduplication_pool_size", this.deduplication_pool_size);
        }

        if (this.deduplication_hash_table_size != null) {
            map.put("deduplication_hash_table_size", this.deduplication_hash_table_size);
        }

        if (this.deduplication_max_node_num != null) {
            map.put("deduplication_max_node_num", this.deduplication_max_node_num);
        }


        return map;
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        Map<String, String> fieldMapping = new HashMap<>();
        fieldMapping.put("Depth Offset", "depth_offset");
        fieldMapping.put("Deduplication No Care DSCP", "deduplication_no_care_dscp");
        fieldMapping.put("Deduplication No Care Interface", "deduplication_no_care_interface");
        fieldMapping.put("Deduplication No Care L2", "deduplication_no_care_l2");
        fieldMapping.put("Deduplication No Care MAC", "deduplication_no_care_mac");
        fieldMapping.put("Deduplication No Care TCP Flag", "deduplication_no_care_tcp_flag");
        fieldMapping.put("Deduplication No Care FCS", "deduplication_no_care_fcs");
        fieldMapping.put("Deduplication No Care TTL", "deduplication_no_care_ttl");
        fieldMapping.put("Deduplication No Care IPID", "deduplication_no_care_ipid");
        fieldMapping.put("Deduplication No Care IP", "deduplication_no_care_ip");
        fieldMapping.put("Deduplication No Care SMAC", "deduplication_no_care_smac");
        fieldMapping.put("Deduplication No Care DMAC", "deduplication_no_care_dmac");
        fieldMapping.put("Deduplication No Care SIP", "deduplication_no_care_sip");
        fieldMapping.put("Deduplication No Care DIP", "deduplication_no_care_dip");
        fieldMapping.put("Deduplication No Care Sport", "deduplication_no_care_sport");
        fieldMapping.put("Deduplication No Care Dport", "deduplication_no_care_dport");
        fieldMapping.put("Deduplication No Care L4", "deduplication_no_care_l4");
        fieldMapping.put("Deduplication Max Timer Out", "deduplication_max_timer_out");
        fieldMapping.put("Deduplication Pool Size", "deduplication_pool_size");
        fieldMapping.put("Deduplication Hash Table Size", "deduplication_hash_table_size");
        fieldMapping.put("Deduplication Max Node Num", "deduplication_max_node_num");

        Map<String, Object> resultMap = new HashMap<>();
        dynamicAttributesvalue.forEach((key, value) -> {
            if (fieldMapping.containsKey(key)) {
                resultMap.put(fieldMapping.get(key), value);
            }
        });

        return resultMap;
    }

}
