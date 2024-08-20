package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemMemDTO {

    @JsonProperty(value = "Free")
    private String free;
    @JsonProperty(value = "Total")
    private String total;
    @JsonProperty(value = "Usage")
    private String usage;
    @JsonProperty(value = "Used")
    private String used;

    private SystemDiskListDTO swap;

    public SystemMemDTO(Map<String, Object> sysMemObj) {
        this.total = sysMemObj.containsKey("total") ? (String) sysMemObj.get("total") : "";
        this.free = sysMemObj.containsKey("free") ? (String) sysMemObj.get("free") : "";
        this.usage = sysMemObj.containsKey("usage") ? (String) sysMemObj.get("usage") : "";
        this.used = sysMemObj.containsKey("used") ? (String) sysMemObj.get("used") : "";

        Map<String, Object> sysSwapObj = (Map<String, Object>) sysMemObj.get("swap");
        this.swap = SystemDiskListDTO.getDev(sysSwapObj);
    }

    public static SystemMemDTO getMem(Map<String, Object> sysMemObj) {
        return new SystemMemDTO(sysMemObj);
    }
}
