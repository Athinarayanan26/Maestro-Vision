package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class IngressDeduplicationStatDTO {
    @JsonProperty(value = "Same Pkt")
    private Object same_pkt;

    @JsonProperty(value = "Input Pkt")
    private Object input_pkt;

    public IngressDeduplicationStatDTO(Map<String, Object> deduplicationStat) {
        this.same_pkt = deduplicationStat.getOrDefault("same_pkt", "");
        this.input_pkt = deduplicationStat.getOrDefault("input_pkt", "");

    }
}