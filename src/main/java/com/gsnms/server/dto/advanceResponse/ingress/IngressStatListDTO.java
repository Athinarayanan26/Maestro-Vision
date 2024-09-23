package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class IngressStatListDTO {

    @JsonProperty(value = "Deduplication Stat")
    private IngressDeduplicationStatDTO deduplication_stat;

    @JsonProperty(value = "Packet Type Bps")
    private PacketTypeBpsDTO packet_type_bps;

    @JsonProperty(value = "Packet Type Octets")
    private PacketTypeOctetsDTO packet_type_octets;

    @JsonProperty(value = "Packet Type Packets")
    private PacketTypePacketsDTO packet_type_packets;

    @JsonProperty(value = "Packet Type Pps")
    private PacketTypePpsDTO packet_type_pps;

    @JsonProperty(value = "In Packets")
    private Object in_packets;

    @JsonProperty(value = "In Octets")
    private Object in_octets;

    @JsonProperty(value = "In Bps")
    private Object in_bps;

    @JsonProperty(value = "In Pps")
    private Object in_pps;

    @JsonProperty(value = "Out Packets")
    private Object out_packets;

    @JsonProperty(value = "Out Octets")
    private Object out_octets;

    @JsonProperty(value = "Out Pps")
    private Object out_pps;

    @JsonProperty(value = "Out Bps")
    private Object out_bps;

    @JsonProperty(value = "Drop Packets")
    private Object drop_packets;

    @JsonProperty(value = "Rx Miss Packets")
    private Object rx_miss_packets;

    @JsonProperty(value = "Tx Error Packets")
    private Object tx_error_packets;

    @JsonProperty(value = "Rule Not Hit Packets")
    private Object rule_not_hit_packets;

    @JsonProperty(value = "Rx Broken Packets")
    private Object rx_broken_packets;


    public IngressStatListDTO(Map<String, Object> dynamicValue) {

        Map<String, Object> deduplicationStat = (Map<String, Object>) dynamicValue.get("deduplication_stat");
        this.deduplication_stat = new IngressDeduplicationStatDTO(deduplicationStat);

//        Map<String, Object> packetTypeBps = (Map<String, Object>) dynamicValue.get("packet_type_bps");
//        this.packet_type_bps = new PacketTypeBpsDTO(packetTypeBps);
//
//        Map<String, Object> PacketTypeOctets = (Map<String, Object>) dynamicValue.get("packet_type_octets");
//        this.packet_type_octets = new PacketTypeOctetsDTO(PacketTypeOctets);
//
//        Map<String, Object> PacketTypePackets = (Map<String, Object>) dynamicValue.get("packet_type_packets");
//        this.packet_type_packets = new PacketTypePacketsDTO(PacketTypePackets);
//
//        Map<String, Object> PacketTypePps = (Map<String, Object>) dynamicValue.get("packet_type_pps");
//        this.packet_type_pps = new PacketTypePpsDTO(PacketTypePps);

        this.in_packets = dynamicValue.getOrDefault("in_packets", "");
        this.in_octets = dynamicValue.getOrDefault("in_octets", "");
        this.in_bps = dynamicValue.getOrDefault("in_bps", "");
        this.in_pps = dynamicValue.getOrDefault("in_pps", "");
        this.out_packets = dynamicValue.getOrDefault("out_packets", "");
        this.out_octets = dynamicValue.getOrDefault("out_octets", "");
        this.out_pps = dynamicValue.getOrDefault("out_pps", "");
        this.out_bps = dynamicValue.getOrDefault("out_bps", "");
        this.drop_packets = dynamicValue.getOrDefault("drop_packets", "");
        this.rx_miss_packets = dynamicValue.getOrDefault("rx_miss_packets", "");
        this.tx_error_packets = dynamicValue.getOrDefault("tx_error_packets", "");
        this.rule_not_hit_packets = dynamicValue.getOrDefault("rule_not_hit_packets", "");
        this.rx_broken_packets = dynamicValue.getOrDefault("rx_broken_packets", "");
    }
}
