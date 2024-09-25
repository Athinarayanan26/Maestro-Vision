package com.gsnms.server.dto.advancePacketBroker.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SetInterfaceDeduplicationDTO {
    @JsonProperty(value = "Depth Offset")
    private Integer depth_offset;
    //depth_bytes is missing
    @JsonProperty(value = "Depth Bytes")
    private Integer depth_bytes;

    @JsonProperty(value = "Deduplication No Care DSCP")
    private Integer deduplication_no_care_dscp;

    @JsonProperty(value = "Deduplication No Care Interface")
    private Integer deduplication_no_care_interface;

    @JsonProperty(value = "Deduplication No Care L2")
    private Integer deduplication_no_care_l2;

    @JsonProperty(value = "Deduplication No Care MAC")
    private Integer deduplication_no_care_mac;

    @JsonProperty(value = "Deduplication No Care TCP Flag")
    private Integer deduplication_no_care_tcp_flag;

    @JsonProperty(value = "Deduplication No Care FCS")
    private Integer deduplication_no_care_fcs;

    @JsonProperty(value = "Deduplication No Care TTL")
    private Integer deduplication_no_care_ttl;

    @JsonProperty(value = "Deduplication No Care IPID")
    private Integer deduplication_no_care_ipid;

    @JsonProperty(value = "Deduplication No Care IP")
    private Integer deduplication_no_care_ip;

    @JsonProperty(value = "Deduplication No Care SMAC")
    private Integer deduplication_no_care_smac;

    @JsonProperty(value = "Deduplication No Care DMAC")
    private Integer deduplication_no_care_dmac;

    @JsonProperty(value = "Deduplication No Care SIP")
    private Integer deduplication_no_care_sip;

    @JsonProperty(value = "Deduplication No Care DIP")
    private Integer deduplication_no_care_dip;
//
    @JsonProperty(value = "Deduplication No Care Sport")
    private Integer deduplication_no_care_sport;

    @JsonProperty(value = "Deduplication No Care Dport")
    private Boolean deduplication_no_care_dport;

    @JsonProperty(value = "Deduplication No Care L4")
    private Integer deduplication_no_care_l4;
//
    @JsonProperty(value = "Deduplication Max Timer Out")
    private Integer deduplication_max_timer_out;

    @JsonProperty(value = "Deduplication Pool Size")
    private Integer deduplication_pool_size;

    @JsonProperty(value = "Deduplication Hash Table Size")
    private Integer deduplication_hash_table_size;

    @JsonProperty(value = "Deduplication Max Node Num")
    private Integer deduplication_max_node_num;

    public SetInterfaceDeduplicationDTO(Map<String, Object> deDuplicationConfig) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//        if (deDuplicationConfig != null) {

        this.depth_offset = deDuplicationConfig.containsKey("depth_offset")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("depth_offset"))
                : 0;
        this.depth_bytes = deDuplicationConfig.containsKey("depth_bytes")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("depth_bytes"))
                : 0;
//            this.deduplication_no_care_dscp = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_dscp");
//            this.deduplication_no_care_interface = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_interface");
//            this.deduplication_no_care_l2 = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_l2");
//            this.deduplication_no_care_mac = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_mac");
//            this.deduplication_no_care_tcp_flag = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_tcp_flag");
//            this.deduplication_no_care_fcs =advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_fcs");
//            this.deduplication_no_care_ttl = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_ttl");
//            this.deduplication_no_care_ipid = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_ipid");
//            this.deduplication_no_care_ip = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_ip");
//            this.deduplication_no_care_smac = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_smac");
//            this.deduplication_no_care_dmac = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_dmac");
//            this.deduplication_no_care_sip = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_sip");
//            this.deduplication_no_care_dip = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_dip");
//            this.deduplication_no_care_sport = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_sport");
            this.deduplication_no_care_dport = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_dport");
//            this.deduplication_no_care_l4 = advanceCommonUtils.getBooleanFromMap(deDuplicationConfig, "deduplication_no_care_l4");
//

        this.deduplication_no_care_l4 = deDuplicationConfig.containsKey("deduplication_no_care_l4")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_l4"))
                : 0;
//            this.deduplication_pool_size = getStringFromMap(deDuplicationConfig, "deduplication_pool_size");
//        this.deduplication_no_care_dport = deDuplicationConfig.containsKey("deduplication_no_care_dport")
//                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_dport"))
//                : 0;
//            this.deduplication_hash_table_size = getStringFromMap(deDuplicationConfig, "deduplication_hash_table_size");
        this.deduplication_no_care_sport = deDuplicationConfig.containsKey("deduplication_no_care_sport")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_sport"))
                : 0;
////            this.deduplication_max_node_num = getStringFromMap(deDuplicationConfig, "deduplication_max_node_num");
        this.deduplication_no_care_dip = deDuplicationConfig.containsKey("deduplication_no_care_dip")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_dip"))
                : 0;
        this.deduplication_no_care_sip = deDuplicationConfig.containsKey("deduplication_no_care_sip")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_sip"))
                : 0;
////            this.deduplication_pool_size = getStringFromMap(deDuplicationConfig, "deduplication_pool_size");
        this.deduplication_no_care_dmac = deDuplicationConfig.containsKey("deduplication_no_care_dmac")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_dmac"))
                : 0;
////            this.deduplication_hash_table_size = getStringFromMap(deDuplicationConfig, "deduplication_hash_table_size");
        this.deduplication_no_care_smac = deDuplicationConfig.containsKey("deduplication_no_care_smac")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_smac"))
                : 0;
//            this.deduplication_max_node_num = getStringFromMap(deDuplicationConfig, "deduplication_max_node_num");
        this.deduplication_no_care_ip = deDuplicationConfig.containsKey("deduplication_no_care_ip")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_ip"))
                : 0;
        this.deduplication_no_care_ipid = deDuplicationConfig.containsKey("deduplication_no_care_ipid")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_ipid"))
                : 0;
//            this.deduplication_pool_size = getStringFromMap(deDuplicationConfig, "deduplication_pool_size");
        this.deduplication_no_care_ttl = deDuplicationConfig.containsKey("deduplication_no_care_ttl")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_ttl"))
                : 0;
//            this.deduplication_hash_table_size = getStringFromMap(deDuplicationConfig, "deduplication_hash_table_size");
        this.deduplication_no_care_fcs = deDuplicationConfig.containsKey("deduplication_no_care_fcs")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_fcs"))
                : 0;
//            this.deduplication_max_node_num = getStringFromMap(deDuplicationConfig, "deduplication_max_node_num");
        this.deduplication_no_care_tcp_flag = deDuplicationConfig.containsKey("deduplication_no_care_tcp_flag")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_tcp_flag"))
                : 0;
        this.deduplication_no_care_mac = deDuplicationConfig.containsKey("deduplication_no_care_mac")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_mac"))
                : 0;
//            this.deduplication_pool_size = getStringFromMap(deDuplicationConfig, "deduplication_pool_size");
        this.deduplication_no_care_l2 = deDuplicationConfig.containsKey("deduplication_no_care_l2")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_l2"))
                : 0;
//            this.deduplication_hash_table_size = getStringFromMap(deDuplicationConfig, "deduplication_hash_table_size");
        this.deduplication_no_care_interface = deDuplicationConfig.containsKey("deduplication_no_care_interface")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_interface"))
                : 0;
//            this.deduplication_max_node_num = getStringFromMap(deDuplicationConfig, "deduplication_max_node_num");
        this.deduplication_no_care_dscp = deDuplicationConfig.containsKey("deduplication_no_care_dscp")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_no_care_dscp"))
                : 0;


        this.deduplication_max_timer_out = deDuplicationConfig.containsKey("deduplication_max_timer_out")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_max_timer_out"))
                : 0;
//            this.deduplication_pool_size = getStringFromMap(deDuplicationConfig, "deduplication_pool_size");
        this.deduplication_pool_size = deDuplicationConfig.containsKey("deduplication_pool_size")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_pool_size"))
                : 0;
//            this.deduplication_hash_table_size = getStringFromMap(deDuplicationConfig, "deduplication_hash_table_size");
        this.deduplication_hash_table_size = deDuplicationConfig.containsKey("deduplication_hash_table_size")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_hash_table_size"))
                : 0;
//            this.deduplication_max_node_num = getStringFromMap(deDuplicationConfig, "deduplication_max_node_num");
        this.deduplication_max_node_num = deDuplicationConfig.containsKey("deduplication_max_node_num")
                ? advanceCommonUtils.convertToInt(deDuplicationConfig.get("deduplication_max_node_num"))
                : 0;
//        } else {
//            this.depth_offset = depth_offset;
//            this.depth_bytes = depth_bytes;
//            this.deduplication_no_care_dscp = deduplication_no_care_dscp;
//            this.deduplication_no_care_interface = deduplication_no_care_interface;
//            this.deduplication_no_care_l2 = deduplication_no_care_l2;
//            this.deduplication_no_care_mac = deduplication_no_care_mac;
//            this.deduplication_no_care_tcp_flag = deduplication_no_care_tcp_flag;
//            this.deduplication_no_care_fcs = deduplication_no_care_fcs;
//            this.deduplication_no_care_ttl = deduplication_no_care_ttl;
//            this.deduplication_no_care_ipid = deduplication_no_care_ipid;
//            this.deduplication_no_care_ip = deduplication_no_care_ip;
//            this.deduplication_no_care_smac = deduplication_no_care_smac;
//            this.deduplication_no_care_dmac = deduplication_no_care_dmac;
//            this.deduplication_no_care_sip = deduplication_no_care_sip;
//            this.deduplication_no_care_dip = deduplication_no_care_dip;
//            this.deduplication_no_care_sport = deduplication_no_care_sport;
//            this.deduplication_no_care_dport = deduplication_no_care_dport;
//            this.deduplication_no_care_l4 = deduplication_no_care_l4;
//            this.deduplication_max_timer_out = deduplication_max_timer_out;
//            this.deduplication_pool_size = deduplication_pool_size;
//            this.deduplication_hash_table_size = deduplication_hash_table_size;
//            this.deduplication_max_node_num = deduplication_max_node_num;

//        }
    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }

}
