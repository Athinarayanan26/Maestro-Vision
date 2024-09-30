package com.gsnms.server.dto.advanceResponse.http;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.HashMap;
import java.util.Map;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class HttpStatDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Delete Timer Group")
    private Object delete_timer_group;

    @JsonProperty(value = "No Buffer Count")
    private Object no_buffer_count;

    @JsonProperty(value = "Request Count")
    private Object request_count;

    @JsonProperty(value = "Session Delete")
    private Object session_delete;

    @JsonProperty(value = "Session Sumbit")
    private Object session_sumbit;

    @JsonProperty(value = "Submit Timer Group")
    private Object submit_timer_group;

    @JsonProperty(value = "Submit Timer Group Fail")
    private Object submit_timer_group_fail;

    @JsonProperty(value = "Response Count")
    private Object response_count;

    // Constructor to set default values
    public HttpStatDTO(Map<String, Object> stringObjectMap) {
        this.delete_timer_group = stringObjectMap.getOrDefault("delete_timer_group", "0");
        this.no_buffer_count = stringObjectMap.getOrDefault("no_buffer_count", "0");
        this.request_count = stringObjectMap.getOrDefault("request_count", "0");
        this.session_delete = stringObjectMap.getOrDefault("session_delete", "0");
        this.session_sumbit = stringObjectMap.getOrDefault("session_sumbit", "0");
        this.submit_timer_group = stringObjectMap.getOrDefault("submit_timer_group", "0");
        this.submit_timer_group_fail = stringObjectMap.getOrDefault("submit_timer_group_fail", "0");
        this.response_count = stringObjectMap.getOrDefault("response_count", "0");
    }

    // Method to convert DTO to a Map
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("delete_timer_group", this.delete_timer_group);
        map.put("no_buffer_count", this.no_buffer_count);
        map.put("request_count", this.request_count);
        map.put("session_delete", this.session_delete);
        map.put("session_sumbit", this.session_sumbit);
        map.put("submit_timer_group", this.submit_timer_group);
        map.put("submit_timer_group_fail", this.submit_timer_group_fail);
        map.put("response_count", this.response_count);
        return map;
    }
}
