package com.gsnms.server.dto.advanceResponse.dns;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class DnsConfigDTO {
    @JsonProperty(value = "Domain Name")
    private String domain_name;

    @JsonProperty(value = "Aging Time")
    private Object aging_time;

    public DnsConfigDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//        this.aging_time = stringObjectMap.getOrDefault("aging_time", "");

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

        this.domain_name = stringObjectMap.containsKey("domain_name") ? advanceCommonUtils.convertToString(stringObjectMap.get("domain_name")) : "";
    }
    }
