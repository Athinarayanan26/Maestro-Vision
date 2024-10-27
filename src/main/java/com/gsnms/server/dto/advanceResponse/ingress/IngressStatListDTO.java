package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@NoArgsConstructor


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

    public Object toPatchMap(Map<String, Object> dynamicAttributes) {

        System.out.println("====dynamicAttributes======" + dynamicAttributes);
        Map<String, Object> finalResult = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("valuess"+key + "," +value);

            // Split the key by '/'
            String[] parts = key.split("/");

            System.out.println("parts in key"+parts.length);

            if (parts.length == 1) {
                System.out.println("inside"+key);
                // Handle top-level attributes
                switch (key) {
                    case "In Packets":
                        this.in_packets = value.toString();
                        finalResult.put("/in_packets", value); // Add to finalResult
                        break;
                    case "In Octets":
                        this.in_octets = value;
                        finalResult.put("/in_octets", value); // Add to finalResult
                        break;
                    case "In Bps":
                        this.in_bps = value.toString();
                        finalResult.put("/in_bps", value); // Add to finalResult
                        break;
                    case "In Pps":
                        this.in_pps = value.toString();
                        finalResult.put("/in_pps", value); // Add to finalResult
                        break;
                    case "Out Packets":
                        this.out_packets = value.toString();
                        finalResult.put("/out_packets", value); // Add to finalResult
                        break;
                    case "Out Octets":
                        this.out_octets = value.toString();
                        finalResult.put("/out_octets", value); // Add to finalResult
                        break;
                    case "Out Pps":
                        this.out_pps = value;
                        finalResult.put("/out_pps", value); // Add to finalResult
                        break;
                    case "Out Bps":
                        this.out_bps = value.toString();
                        finalResult.put("/out_bps", value); // Add to finalResult
                        break;
                    case "Drop Packets":
                        this.drop_packets = value.toString();
                        finalResult.put("/drop_packets", value); // Add to finalResult
                        break;
                    case "Rx Miss Packets":
                        this.rx_miss_packets = value.toString();
                        finalResult.put("/rx_miss_packets", value); // Add to finalResult
                        break;
                    case "Tx Error Packets":
                        this.tx_error_packets = value.toString();
                        finalResult.put("/tx_error_packets", value); // Add to finalResult
                        System.out.println("finaling ourpur"+finalResult);
                        break;
                    case "Rule Not Hit Packets":

                        this.rule_not_hit_packets = value.toString();
                        finalResult.put("/rule_not_hit_packets", value); // Add to finalResult
                        break;
                    case "Rx Broken Packets":
                        this.rx_broken_packets = value.toString();
                        finalResult.put("/rx_broken_packets", value); // Add to finalResult
                        break;
                    default:
                        break;
                }
            } else if (parts.length >= 2) {
                String configType = parts[0];
                String remainingKey = parts[1];
                Map<String, Object> nestedAttributes = new HashMap<>();
                nestedAttributes.put(remainingKey, value);

                String extractedKey;
                switch (configType) {
                    case "Deduplication Stat":
                        if (this.deduplication_stat == null) {
                            this.deduplication_stat = new IngressDeduplicationStatDTO(new HashMap<>());
                        }
                        extractedKey = this.deduplication_stat.toMap(nestedAttributes).keySet().iterator().next();
                        finalResult.put("/deduplication_stat/" + extractedKey, value);
                        break;

                    case "Packet Type Bps":
                        if (this.packet_type_bps == null) {
                            this.packet_type_bps = new PacketTypeBpsDTO(new HashMap<>());
                        }
                        extractedKey = (String) this.packet_type_bps.toMap(nestedAttributes).keySet().iterator().next();
                        finalResult.put("/ip_reass_config/" + extractedKey, value);
                        break;

                    case "Packet Type Octets":
                        if (this.packet_type_octets == null) {
                            this.packet_type_octets = new PacketTypeOctetsDTO(new HashMap<>());
                        }
                        extractedKey = (String) this.packet_type_octets.toMap(nestedAttributes).keySet().iterator().next();
                        finalResult.put("/tcp_encap_config/" + extractedKey, value);
                        break;

                    case "Packet Type Packets":
                        if (this.packet_type_packets == null) {
                            this.packet_type_packets = new PacketTypePacketsDTO(new HashMap<>());
                        }
                        extractedKey = (String) this.packet_type_packets.toMap(nestedAttributes).keySet().iterator().next();
                        finalResult.put("/tcp_reass_config/" + extractedKey, value);
                        break;

                    case "Packet Type Pps":
                        if (this.packet_type_pps == null) {
                            this.packet_type_pps = new PacketTypePpsDTO(new HashMap<>());
                        }
                        extractedKey = (String) this.packet_type_pps.toMap(nestedAttributes).keySet().iterator().next();
                        finalResult.put("/tcpip_stack_config/" + extractedKey, value);
                        break;

                    default:
                        break;
                }
            }
        }

        System.out.println("====finalResult======" + finalResult);
        return finalResult;
    }
}
