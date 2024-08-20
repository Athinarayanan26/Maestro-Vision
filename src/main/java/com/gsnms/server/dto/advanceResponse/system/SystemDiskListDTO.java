package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class SystemDiskListDTO {
    @JsonProperty(value = "Free")
    private String free;
    @JsonProperty(value = "Total")
    private String total;
    @JsonProperty(value = "Usage")
    private String usage;
    @JsonProperty(value = "Used")
    private String used;

    public SystemDiskListDTO(Map<String, Object> sysDiskObj) {
        this.total = sysDiskObj.containsKey("total") ? (String) sysDiskObj.get("total") : "0";
        this.free = sysDiskObj.containsKey("free") ? (String) sysDiskObj.get("free") : "";
        this.usage = sysDiskObj.containsKey("usage") ? (String) sysDiskObj.get("usage") : "";
        this.used = sysDiskObj.containsKey("used") ? (String) sysDiskObj.get("used") : "";
    }

    public static SystemDiskListDTO getDev(Map<String, Object> sysDiskObj) {
        return new SystemDiskListDTO(sysDiskObj);
    }
}
