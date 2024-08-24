package com.gsnms.server.dto.advanceResponse.hwDpdk;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class HwDpdkStatListDTO {
    @JsonProperty(value = "Rx Error")
    private Object rx_error;

    @JsonProperty(value = "Rx Miss")
    private Object rx_miss;

    @JsonProperty(value = "Rx Octets")
    private Object rx_octets;

    @JsonProperty(value = "Rx Packets")
    private Object rx_packets;

    @JsonProperty(value = "Tx Error")
    private Object tx_error;

    @JsonProperty(value = "Tx Failed")
    private Object tx_failed;

    @JsonProperty(value = "Tx Octets")
    private Object tx_octets;

    @JsonProperty(value = "Tx Packets")
    private Object tx_packets;

    // Constructor to set default values
    public HwDpdkStatListDTO(Map<String, Object> stringObjectMap) {
        this.rx_error = stringObjectMap.getOrDefault("rx_error", "");
        this.rx_miss = stringObjectMap.getOrDefault("rx_miss", "");
        this.rx_octets = stringObjectMap.getOrDefault("rx_octets", "");
        this.rx_packets = stringObjectMap.getOrDefault("rx_packets", "");
        this.tx_error = stringObjectMap.getOrDefault("tx_error", "");
        this.tx_failed = stringObjectMap.getOrDefault("tx_failed", "");
        this.tx_octets = stringObjectMap.getOrDefault("tx_octets", "");
        this.tx_packets = stringObjectMap.getOrDefault("tx_packets", "");
    }

    // Getters and setters can be added here if needed
}

