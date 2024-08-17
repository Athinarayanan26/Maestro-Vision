package com.gsnms.server.dto.advanceResponse;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemStatusDTO {
    @JsonProperty(value = "Display Type")
    private String display_type;

    @JsonProperty(value = "Disk")
    private String disk;

    @JsonProperty(value = "Memory")
    private String mem;

    @JsonProperty(value = "CPU")
    private SystemCpuDTO cpu;

    public SystemStatusDTO(Map<String, Object> systemMap) {
        boolean cpuObj = systemMap.containsKey("cpu");
        if(cpuObj) {
            this.cpu = SystemCpuDTO.getCpu((JSONObject) systemMap.get("cpu"));
        }
    }
}
