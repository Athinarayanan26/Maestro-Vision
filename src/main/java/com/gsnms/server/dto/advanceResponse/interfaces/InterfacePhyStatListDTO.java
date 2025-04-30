package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class InterfacePhyStatListDTO {

    @JsonProperty(value = "RX BPS")
    private Object rx_bps;

    @JsonProperty(value = "RX Error Packets")
    private Object rx_error_packets;

    @JsonProperty(value = "RX Octets")
    private Object rx_octets;

    @JsonProperty(value = "RX Packets")
    private Object rx_packets;

    @JsonProperty(value = "RX PPS")
    private Object rx_pps;

    @JsonProperty(value = "TX BPS")
    private Object tx_bps;

    @JsonProperty(value = "TX Error Packets")
    private Object tx_error_packets;

    @JsonProperty(value = "TX Octets")
    private Object tx_octets;

    @JsonProperty(value = "TX Packets")
    private Object tx_packets;

    @JsonProperty(value = "TX PPS")
    private Object tx_pps;

    @JsonProperty(value = "Timestamp")
    private Instant timestamp;

    public InterfacePhyStatListDTO(Map<String, Object> jsonObject) {
        this.rx_bps = jsonObject.getOrDefault("rx_bps", 0);
        this.rx_error_packets = jsonObject.getOrDefault("rx_error_packets", 0);
        this.rx_octets = jsonObject.getOrDefault("rx_octets", 0);
        this.rx_packets = jsonObject.getOrDefault("rx_packets", 0);
        this.rx_pps = jsonObject.getOrDefault("rx_pps", 0);
        this.tx_bps = jsonObject.getOrDefault("tx_bps", 0);
        this.tx_error_packets = jsonObject.getOrDefault("tx_error_packets", 0);
        this.tx_octets = jsonObject.getOrDefault("tx_octets", 0);
        this.tx_packets = jsonObject.getOrDefault("tx_packets", 0);
        this.tx_pps = jsonObject.getOrDefault("tx_pps", 0);
    }

    public InterfacePhyStatListDTO(Map<String, Object> jsonObject, Instant timestamp) {
        this.rx_bps = jsonObject.getOrDefault("rx_bps", 0);
        this.rx_error_packets = jsonObject.getOrDefault("rx_error_packets", 0);
        this.rx_octets = jsonObject.getOrDefault("rx_octets", 0);
        this.rx_packets = jsonObject.getOrDefault("rx_packets", 0);
        this.rx_pps = jsonObject.getOrDefault("rx_pps", 0);
        this.tx_bps = jsonObject.getOrDefault("tx_bps", 0);
        this.tx_error_packets = jsonObject.getOrDefault("tx_error_packets", 0);
        this.tx_octets = jsonObject.getOrDefault("tx_octets", 0);
        this.tx_packets = jsonObject.getOrDefault("tx_packets", 0);
        this.tx_pps = jsonObject.getOrDefault("tx_pps", 0);
        this.timestamp = timestamp;
    }

}
