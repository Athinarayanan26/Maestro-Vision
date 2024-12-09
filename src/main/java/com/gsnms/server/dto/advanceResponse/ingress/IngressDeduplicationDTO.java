package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;
import java.util.function.BiConsumer;

public class IngressDeduplicationDTO {
    @JsonProperty(value = "Depth Offset")
    private Object depth_offset;

    @JsonProperty(value = "Depth Bytes")
    private Object depth_bytes;

    @JsonProperty(value = "L5 Enable")
    private Object l5_enable;

    @JsonProperty(value = "Deduplication No Care DSCP")
    private Object deduplication_no_care_dscp;

    @JsonProperty(value = "Deduplication No Care Interface")
    private Object deduplication_no_care_interface;

    @JsonProperty(value = "Deduplication No Care L2")
    private Object deduplication_no_care_l2;

    @JsonProperty(value = "Deduplication No Care MAC")
    private Object deduplication_no_care_mac;

    @JsonProperty(value = "Deduplication No Care TCP Flag")
    private Object deduplication_no_care_tcp_flag;

    @JsonProperty(value = "Deduplication No Care FCS")
    private Object deduplication_no_care_fcs;

    @JsonProperty(value = "Deduplication No Care TTL")
    private Object deduplication_no_care_ttl;

    @JsonProperty(value = "Deduplication No Care IPID")
    private Object deduplication_no_care_ipid;

    @JsonProperty(value = "Deduplication No Care IP")
    private Object deduplication_no_care_ip;

    @JsonProperty(value = "Deduplication No Care SMAC")
    private Object deduplication_no_care_smac;

    @JsonProperty(value = "Deduplication No Care DMAC")
    private Object deduplication_no_care_dmac;

    @JsonProperty(value = "Deduplication No Care SIP")
    private Object deduplication_no_care_sip;

    @JsonProperty(value = "Deduplication No Care DIP")
    private Object deduplication_no_care_dip;

    @JsonProperty(value = "Deduplication No Care Sport")
    private Object deduplication_no_care_sport;

    @JsonProperty(value = "Deduplication No Care Dport")
    private Object deduplication_no_care_dport;

    @JsonProperty(value = "Deduplication No Care L4")
    private Object deduplication_no_care_l4;

    @JsonProperty(value = "Deduplication Max Timer Out")
    private Object deduplication_max_timer_out;

    @JsonProperty(value = "Deduplication Pool Size")
    private Object deduplication_pool_size;

    @JsonProperty(value = "Deduplication Hash Table Size")
    private Object deduplication_hash_table_size;

    @JsonProperty(value = "Deduplication Max Node Num")
    private Object deduplication_max_node_num;

    public IngressDeduplicationDTO() {}

    public IngressDeduplicationDTO(Map<String, Object> deDuplicationConfig) {
        if (deDuplicationConfig != null) {
//            this.depth_offset = getStringFromMap(deDuplicationConfig, "depth_offset");
//            this.deduplication_no_care_dscp = getStringFromMap(deDuplicationConfig, "deduplication_no_care_dscp");
//            this.deduplication_no_care_interface = getStringFromMap(deDuplicationConfig, "deduplication_no_care_interface");
//            this.deduplication_no_care_l2 = getStringFromMap(deDuplicationConfig, "deduplication_no_care_l2");
//            this.deduplication_no_care_mac = getStringFromMap(deDuplicationConfig, "deduplication_no_care_mac");
//            this.deduplication_no_care_tcp_flag = getStringFromMap(deDuplicationConfig, "deduplication_no_care_tcp_flag");
//            this.deduplication_no_care_fcs = getStringFromMap(deDuplicationConfig, "deduplication_no_care_fcs");
//            this.deduplication_no_care_ttl = getStringFromMap(deDuplicationConfig, "deduplication_no_care_ttl");
//            this.deduplication_no_care_ipid = getStringFromMap(deDuplicationConfig, "deduplication_no_care_ipid");
//            this.deduplication_no_care_ip = getStringFromMap(deDuplicationConfig, "deduplication_no_care_ip");
//            this.deduplication_no_care_smac = getStringFromMap(deDuplicationConfig, "deduplication_no_care_smac");
//            this.deduplication_no_care_dmac = getStringFromMap(deDuplicationConfig, "deduplication_no_care_dmac");
//            this.deduplication_no_care_sip = getStringFromMap(deDuplicationConfig, "deduplication_no_care_sip");
//            this.deduplication_no_care_dip = getStringFromMap(deDuplicationConfig, "deduplication_no_care_dip");
//            this.deduplication_no_care_sport = getStringFromMap(deDuplicationConfig, "deduplication_no_care_sport");
//            this.deduplication_no_care_dport = getStringFromMap(deDuplicationConfig, "deduplication_no_care_dport");
//            this.deduplication_no_care_l4 = getStringFromMap(deDuplicationConfig, "deduplication_no_care_l4");


            this.depth_offset = deDuplicationConfig.getOrDefault("depth_offset",0);
            this.l5_enable = deDuplicationConfig.getOrDefault("l5_enable",0);
            this.deduplication_no_care_dscp = deDuplicationConfig.getOrDefault("deduplication_no_care_dscp",0);
            this.deduplication_no_care_interface = deDuplicationConfig.getOrDefault("deduplication_no_care_interface",0);
            this.deduplication_no_care_l2 = deDuplicationConfig.getOrDefault("deduplication_no_care_l2",0);
            this.deduplication_no_care_mac = deDuplicationConfig.getOrDefault("deduplication_no_care_mac",0);
            this.deduplication_no_care_tcp_flag = deDuplicationConfig.getOrDefault("deduplication_no_care_tcp_flag",0);
            this.deduplication_no_care_fcs = deDuplicationConfig.getOrDefault("deduplication_no_care_fcs",0);
            this.deduplication_no_care_ttl = deDuplicationConfig.getOrDefault("deduplication_no_care_ttl",0);
            this.deduplication_no_care_ipid = deDuplicationConfig.getOrDefault("deduplication_no_care_ipid",0);
            this.deduplication_no_care_ip = deDuplicationConfig.getOrDefault("deduplication_no_care_ip",0);
            this.deduplication_no_care_smac = deDuplicationConfig.getOrDefault("deduplication_no_care_smac",0);
            this.deduplication_no_care_sip = deDuplicationConfig.getOrDefault("deduplication_no_care_sip",0);
            this.deduplication_no_care_dip = deDuplicationConfig.getOrDefault("deduplication_no_care_dip",0);
            this.deduplication_no_care_sport = deDuplicationConfig.getOrDefault("deduplication_no_care_sport",0);
            this.deduplication_no_care_dport = deDuplicationConfig.getOrDefault("deduplication_no_care_dport",0);
            this.deduplication_no_care_l4 = deDuplicationConfig.getOrDefault("deduplication_no_care_l4",0);
            this.deduplication_max_timer_out = deDuplicationConfig.getOrDefault("deduplication_max_timer_out",0);
            this.deduplication_pool_size = deDuplicationConfig.getOrDefault("deduplication_pool_size",4000000);
            this.deduplication_hash_table_size = deDuplicationConfig.getOrDefault("deduplication_hash_table_size",8388608);
            this.deduplication_max_node_num = deDuplicationConfig.getOrDefault("deduplication_max_node_num",33554431);


        }
    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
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

    public void updateFromMap(Map<String, Object> updateAttributes) {

        for (Map.Entry<String, Object> entry : updateAttributes.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value != null) {
                switch (key) {
                    case "Depth Offset":
                        this.depth_offset = value.toString();
                        break;
                    case "Deduplication No Care DSCP":
                        this.deduplication_no_care_dscp = value.toString();
                        break;
                    case "Deduplication No Care Interface":
                        this.deduplication_no_care_interface = value.toString();
                        break;
                    case "Deduplication No Care L2":
                        this.deduplication_no_care_l2 = value.toString();
                        break;
                    case "Deduplication No Care MAC":
                        this.deduplication_no_care_mac = value.toString();
                        break;
                    case "Deduplication No Care TCP Flag":
                        this.deduplication_no_care_tcp_flag = value.toString();
                        break;
                    case "Deduplication No Care FCS":
                        this.deduplication_no_care_fcs = value.toString();
                        break;
                    case "Deduplication No Care TTL":
                        this.deduplication_no_care_ttl = value.toString();
                        break;
                    case "Deduplication No Care IPID":
                        this.deduplication_no_care_ipid = value.toString();
                        break;
                    case "Deduplication No Care IP":
                        this.deduplication_no_care_ip = value.toString();
                        break;
                    case "Deduplication No Care SMAC":
                        this.deduplication_no_care_smac = value.toString();
                        break;
                    case "Deduplication No Care DMAC":
                        this.deduplication_no_care_dmac = value.toString();
                        break;
                    case "Deduplication No Care SIP":
                        this.deduplication_no_care_sip = value.toString();
                        break;
                    case "Deduplication No Care DIP":
                        this.deduplication_no_care_dip = value.toString();
                        break;
                    case "Deduplication No Care Sport":
                        this.deduplication_no_care_sport = value.toString();
                        break;
                    case "Deduplication No Care Dport":
                        this.deduplication_no_care_dport = value.toString();
                        break;
                    case "Deduplication No Care L4":
                        this.deduplication_no_care_l4 = value.toString();
                        break;
                    case "Deduplication Max Timer Out":
                        this.deduplication_max_timer_out = value.toString();
                        break;
                    case "Deduplication Pool Size":
                        this.deduplication_pool_size = value.toString();
                        break;
                    case "Deduplication Hash Table Size":
                        this.deduplication_hash_table_size = value.toString();
                        break;
                    case "Deduplication Max Node Num":
                        this.deduplication_max_node_num = value.toString();
                        break;
                    default:
                        System.out.println("Unknown attribute: " + key);
                        break;
                }
            }
        }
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
}
