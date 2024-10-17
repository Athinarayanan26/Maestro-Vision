package com.gsnms.server.dto.advanceResponse.dns;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DnsConfigAgeDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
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
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("aging_time", this.aging_time != null ? this.aging_time : "");
        return map;
    }
}
