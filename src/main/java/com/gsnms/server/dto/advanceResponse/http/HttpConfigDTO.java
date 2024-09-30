package com.gsnms.server.dto.advanceResponse.http;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.HashMap;
import java.util.Map;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class HttpConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Decode Http2 Enable")
    private Object decode_http2_enable;

    @JsonProperty(value = "Decode Http Enable")
    private Object decode_http_enable;

    @JsonProperty(value = "Http Body Slice Bytes")
    private Object http_body_slice_bytes;

    // Constructor to set default values if map doesn't contain them
    public HttpConfigDTO(Map<String, Object> stringObjectMap) {
        this.decode_http2_enable = stringObjectMap.getOrDefault("decode_http2_enable", "0");
        this.decode_http_enable = stringObjectMap.getOrDefault("decode_http_enable", "1");
        this.http_body_slice_bytes = stringObjectMap.getOrDefault("http_body_slice_bytes", "10240");
    }

    // Method to convert DTO fields to a map with null handling
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("decode_http2_enable", this.decode_http2_enable != null ? this.decode_http2_enable : "0");
        map.put("decode_http_enable", this.decode_http_enable != null ? this.decode_http_enable : "1");
        map.put("http_body_slice_bytes", this.http_body_slice_bytes != null ? this.http_body_slice_bytes : "10240");
        return map;
    }
}

