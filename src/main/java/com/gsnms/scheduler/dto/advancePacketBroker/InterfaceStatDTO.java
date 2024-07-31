package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceStatDTO {
    private String IG;
    private InterfaceStatdeduplicationDTO deduplicationStat;
    private int dropPackets;
    private int inBps;
    private int inOctets;
    private int inPackets;
    private int inPps;
    private int outBps;
    private int outOctets;
    private int outPackets;
    private int outPps;
    private InterfacePacketTypeDTO packetTypeBps;
    private InterfacePacketTypeDTO packetTypeOctets;
    private InterfacePacketTypeDTO packetTypePackets;
    private InterfacePacketTypeDTO packetTypePps;
    private int ruleNotHitPackets;
    private int rxBrokenPackets;
    private int rxMissPackets;
    private int txErrorPackets;

    public InterfaceStatDTO(JSONObject jsonObject) {
    }

    public InterfaceStatDTO(JSONObject jsonObject, String key) {
      //  InterfaceStatDTO interfaceStatDTO = new InterfaceStatDTO();

        JSONObject duplicationObj = jsonObject.getJSONObject("deduplication_stat");
        this.deduplicationStat = InterfaceStatdeduplicationDTO.getStat(duplicationObj);

        JSONObject bpsObj = jsonObject.getJSONObject("packet_type_bps");
        this.packetTypeBps = InterfacePacketTypeDTO.getBps(bpsObj);


        JSONObject octetsObj = jsonObject.getJSONObject("packet_type_octets");
        this.packetTypeOctets = InterfacePacketTypeDTO.getOctets(octetsObj);

        JSONObject packetsObj = jsonObject.getJSONObject("packet_type_packets");
        this.packetTypePackets = InterfacePacketTypeDTO.getPackets(packetsObj);

        JSONObject ppsObj = jsonObject.getJSONObject("packet_type_pps");
        this.packetTypePps = InterfacePacketTypeDTO.getPps(ppsObj);


        this.IG = key;
        //this.deduplicationStat = jsonObject.optJSONObject("deduplication_stat");
        this.dropPackets = jsonObject.optInt("drop_packets", 0);
        this.inBps = jsonObject.optInt("in_bps", 0);
        this.inOctets = jsonObject.optInt("in_octets", 0);
        this.inPackets = jsonObject.optInt("in_packets", 0);
        this.inPps = jsonObject.optInt("in_pps", 0);
        this.outBps = jsonObject.optInt("out_bps", 0);
        this.outOctets = jsonObject.optInt("out_octets", 0);
        this.outPackets = jsonObject.optInt("out_packets", 0);
        this.outPps = jsonObject.optInt("out_pps", 0);
//        this.packetTypeBps = jsonObject.optJSONObject("packet_type_bps");
//        this.packetTypeOctets = jsonObject.optJSONObject("packet_type_octets");
//        this.packetTypePackets = jsonObject.optJSONObject("packet_type_packets");
//        this.packetTypePps = jsonObject.optJSONObject("packet_type_pps");
        this.ruleNotHitPackets = jsonObject.optInt("rule_not_hit_packets", 0);
        this.rxBrokenPackets = jsonObject.optInt("rx_broken_packets", 0);
        this.rxMissPackets = jsonObject.optInt("rx_miss_packets", 0);
        this.txErrorPackets = jsonObject.optInt("tx_error_packets", 0);

    }

    private List<JSONObject> jsonArrayToList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optJSONObject)
                .collect(Collectors.toList()) : null;
    }

    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optString)
                .collect(Collectors.toList()) : null;
    }
}
