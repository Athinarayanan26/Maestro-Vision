package com.gsnms.server.dto.advanceResponse.elag;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ElagStatListDTO {
    @JsonProperty(value = "In Packets")
    private Object in_packets;

    @JsonProperty(value = "In Bytes")
    private Object in_bytes;

    @JsonProperty(value = "In Bps")
    private Object in_bps;

    @JsonProperty(value = "In Pps")
    private Object in_pps;

    // Constructor to set default values
    public ElagStatListDTO(Map<String, Object> stringObjectMap) {
        this.in_packets = stringObjectMap.getOrDefault("in_packets", "");
        this.in_bytes = stringObjectMap.getOrDefault("in_bytes", "");
        this.in_bps = stringObjectMap.getOrDefault("in_bps", "");
        this.in_pps = stringObjectMap.getOrDefault("in_pps", "");
    }

}
