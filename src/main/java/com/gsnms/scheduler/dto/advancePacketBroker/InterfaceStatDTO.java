package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceStatDTO {
    private List<String> deduplicationStat;
    private int dropPackets;
    private int inBps;
    private int inOctets;
    private int inPackets;
    private int inPps;
    private int outBps;
    private int outOctets;
    private int outPackets;
    private int outPps;
    private JSONObject packetTypeBps;
    private JSONObject packetTypeOctets;
    private JSONObject packetTypePackets;
    private JSONObject packetTypePps;
    private int ruleNotHitPackets;
    private int rxBrokenPackets;
    private int rxMissPackets;
    private int txErrorPackets;

    public InterfaceStatDTO(JSONObject jsonObject) {
        this.deduplicationStat = jsonArrayToStringList(jsonObject.optJSONArray("deduplication_stat"));
        this.dropPackets = jsonObject.optInt("drop_packets", 0);
        this.inBps = jsonObject.optInt("in_bps", 0);
        this.inOctets = jsonObject.optInt("in_octets", 0);
        this.inPackets = jsonObject.optInt("in_packets", 0);
        this.inPps = jsonObject.optInt("in_pps", 0);
        this.outBps = jsonObject.optInt("out_bps", 0);
        this.outOctets = jsonObject.optInt("out_octets", 0);
        this.outPackets = jsonObject.optInt("out_packets", 0);
        this.outPps = jsonObject.optInt("out_pps", 0);
        this.packetTypeBps = jsonObject.optJSONObject("packet_type_bps");
        this.packetTypeOctets = jsonObject.optJSONObject("packet_type_octets");
        this.packetTypePackets = jsonObject.optJSONObject("packet_type_packets");
        this.packetTypePps = jsonObject.optJSONObject("packet_type_pps");
        this.ruleNotHitPackets = jsonObject.optInt("rule_not_hit_packets", 0);
        this.rxBrokenPackets = jsonObject.optInt("rx_broken_packets", 0);
        this.rxMissPackets = jsonObject.optInt("rx_miss_packets", 0);
        this.txErrorPackets = jsonObject.optInt("tx_error_packets", 0);
    }

    public InterfaceStatDTO(JSONObject statObj, String key) {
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
