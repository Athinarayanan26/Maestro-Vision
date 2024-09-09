package com.gsnms.server.dto.advanceResponse.http;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class HttpConfigDTO {
    @JsonProperty(value = "Decode Http2 Enable")
    private Object decode_http2_enable;

    @JsonProperty(value = "Decode Http Enable")
    private Object decode_http_enable;

    @JsonProperty(value = "Http Body Slice Bytes")
    private Object http_body_slice_bytes;

    // Constructor to set default values
    public HttpConfigDTO(Map<String, Object> stringObjectMap) {

        this.decode_http2_enable = stringObjectMap.getOrDefault("decode_http2_enable", "0");



        this.decode_http_enable = stringObjectMap.getOrDefault("decode_http_enable", "1");
        this.http_body_slice_bytes = stringObjectMap.getOrDefault("http_body_slice_bytes", "10240");
    }
}
