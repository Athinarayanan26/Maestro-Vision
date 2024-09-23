package com.gsnms.server.dto.advancePacketBroker.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Map;

@Data
@AllArgsConstructor
public class SetInterfaceDeduplicationDTO {
    @JsonProperty(value = "Depth Offset")
    private String depth_offset;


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

    public SetInterfaceDeduplicationDTO(Map<String, Object> deDuplicationConfig) {

        if (deDuplicationConfig != null) {

            this.depth_offset = getStringFromMap(deDuplicationConfig, "depth_offset");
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

}
