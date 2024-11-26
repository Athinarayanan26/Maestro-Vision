package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
public class SystemSfrestMemDTO {
    @JsonProperty(value = "Chunks")
    private Object chunks;

    @JsonProperty(value = "Free")
    private Object free;

    @JsonProperty(value = "Int Size")
    private Object init_size;

    @JsonProperty(value = "Top")
    private Object top;

    @JsonProperty(value = "Total")
    private Object total;

    @JsonProperty(value = "Used")
    private Object used;

    public SystemSfrestMemDTO(Map<String, Object> stringObjectMap) {
        this.chunks = stringObjectMap.getOrDefault("chunks", "");
        this.free = stringObjectMap.getOrDefault("free", "");
        this.init_size = stringObjectMap.getOrDefault("init_size", "");
        this.top = stringObjectMap.getOrDefault("top", "");
        this.total = stringObjectMap.getOrDefault("total", "");
        this.used = stringObjectMap.getOrDefault("used", "");
    }

}
