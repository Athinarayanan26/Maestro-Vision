package com.gsnms.server.dto.advanceResponse.dns;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class DnsConfigAgeDTO {


    @JsonProperty(value = "Aging Time")
    private Object aging_time;

    public DnsConfigAgeDTO(Map<String, Object> stringObjectMap) {

        Object agingTimeValue = stringObjectMap.getOrDefault("aging_time", "");
        if (agingTimeValue instanceof Number) {
            int agingTime = ((Number) agingTimeValue).intValue();
            if (agingTime >= 0 && agingTime <= 65535) {
                this.aging_time = agingTime;
            } else {
                this.aging_time = 0; // Default value if out of range
            }
        } else {
            this.aging_time = 0; // Default value if not a number
        }

          }
    }
