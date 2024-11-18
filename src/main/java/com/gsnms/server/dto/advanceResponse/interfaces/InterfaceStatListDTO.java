package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.Instant;
import java.util.Map;

public class InterfaceStatListDTO {
    @JsonProperty(value = "Drop Packets")
    private String drop_packets;

    @JsonProperty(value = "In Octets")
    private String in_octets;

    @JsonProperty(value = "Out PPS")
    private String out_pps;

    @JsonProperty(value = "Packet Type Packets")
    private InterfacePacketTypeDTO packet_type_packets;

    @JsonProperty(value = "Packet Type PPS")
    private InterfacePacketTypeDTO packet_type_pps;

    @JsonProperty(value = "Out Packets")
    private String out_packets;

    @JsonProperty(value = "In BPS")
    private String in_bps;

    @JsonProperty(value = "Deduplication Stat")
    private InterfaceStatdeduplicationDTO deduplication_stat;

    @JsonProperty(value = "In Packets")
    private String in_packets;

    @JsonProperty(value = "Rx Miss Packets")
    private String rx_miss_packets;

    @JsonProperty(value = "Packet Type Octets")
    private InterfacePacketTypeDTO packet_type_octets;

    @JsonProperty(value = "Rule Not Hit Packets")
    private String rule_not_hit_packets;

    @JsonProperty(value = "TX Error Packets")
    private String tx_error_packets;

    @JsonProperty(value = "Packet Type BPS")
    private InterfacePacketTypeDTO packet_type_bps;

    @JsonProperty(value = "In PPS")
    private String in_pps;

    @JsonProperty(value = "Out BPS")
    private String out_bps;

    @JsonProperty(value = "Out Octets")
    private String out_octets;

    @JsonProperty(value = "Rx Broken Packets")
    private String rx_broken_packets;

    @JsonProperty(value = "Timestamp")
    private Instant timestamp;

    public InterfaceStatListDTO(Map<String, Object> jsonObject) {
        this.drop_packets = getStringFromMap(jsonObject, "drop_packets");
        this.in_octets = getStringFromMap(jsonObject, "in_octets");
        this.out_pps = getStringFromMap(jsonObject, "out_pps");
        this.out_packets = getStringFromMap(jsonObject, "out_packets");
        this.in_bps = getStringFromMap(jsonObject, "in_bps");
        this.in_packets = getStringFromMap(jsonObject, "in_packets");
        this.rx_miss_packets = getStringFromMap(jsonObject, "rx_miss_packets");
        this.rule_not_hit_packets = getStringFromMap(jsonObject, "rule_not_hit_packets");
        this.tx_error_packets = getStringFromMap(jsonObject, "tx_error_packets");
        this.in_pps = getStringFromMap(jsonObject, "in_pps");
        this.out_bps = getStringFromMap(jsonObject, "out_bps");
        this.out_octets = getStringFromMap(jsonObject, "out_octets");
        this.rx_broken_packets = getStringFromMap(jsonObject, "rx_broken_packets");

        Map<String, Object> typeObj = (Map<String, Object>) jsonObject.get("packet_type_packets");
        this.packet_type_packets = new InterfacePacketTypeDTO(typeObj);

        Map<String, Object> ppsObj = (Map<String, Object>) jsonObject.get("packet_type_pps");
        this.packet_type_pps = new InterfacePacketTypeDTO(ppsObj);

        Map<String, Object> bbsObj = (Map<String, Object>) jsonObject.get("packet_type_bps");
        this.packet_type_bps = new InterfacePacketTypeDTO(bbsObj);

        Map<String, Object> octetsObj = (Map<String, Object>) jsonObject.get("packet_type_octets");
        this.packet_type_octets = new InterfacePacketTypeDTO(octetsObj);

        Map<String, Object> statObj = (Map<String, Object>) jsonObject.get("deduplication_stat");
        this.deduplication_stat = new InterfaceStatdeduplicationDTO(statObj);
    }

    public InterfaceStatListDTO(Map<String, Object> jsonObject, Instant timestamp) {

        this.drop_packets = getStringFromMap(jsonObject, "drop_packets");
        this.in_octets = getStringFromMap(jsonObject, "in_octets");
        this.out_pps = getStringFromMap(jsonObject, "out_pps");
        this.out_packets = getStringFromMap(jsonObject, "out_packets");
        this.in_bps = getStringFromMap(jsonObject, "in_bps");
        this.in_packets = getStringFromMap(jsonObject, "in_packets");
        this.rx_miss_packets = getStringFromMap(jsonObject, "rx_miss_packets");
        this.rule_not_hit_packets = getStringFromMap(jsonObject, "rule_not_hit_packets");
        this.tx_error_packets = getStringFromMap(jsonObject, "tx_error_packets");
        this.in_pps = getStringFromMap(jsonObject, "in_pps");
        this.out_bps = getStringFromMap(jsonObject, "out_bps");
        this.out_octets = getStringFromMap(jsonObject, "out_octets");
        this.rx_broken_packets = getStringFromMap(jsonObject, "rx_broken_packets");

        Map<String, Object> typeObj = (Map<String, Object>) jsonObject.get("packet_type_packets");
        this.packet_type_packets = new InterfacePacketTypeDTO(typeObj);

        Map<String, Object> ppsObj = (Map<String, Object>) jsonObject.get("packet_type_pps");
        this.packet_type_pps = new InterfacePacketTypeDTO(ppsObj);

        Map<String, Object> bbsObj = (Map<String, Object>) jsonObject.get("packet_type_bps");
        this.packet_type_bps = new InterfacePacketTypeDTO(bbsObj);

        Map<String, Object> octetsObj = (Map<String, Object>) jsonObject.get("packet_type_octets");
        this.packet_type_octets = new InterfacePacketTypeDTO(octetsObj);

        Map<String, Object> statObj = (Map<String, Object>) jsonObject.get("deduplication_stat");
        this.deduplication_stat = new InterfaceStatdeduplicationDTO(statObj);

        this.timestamp = timestamp;
    }



    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
    }
}
