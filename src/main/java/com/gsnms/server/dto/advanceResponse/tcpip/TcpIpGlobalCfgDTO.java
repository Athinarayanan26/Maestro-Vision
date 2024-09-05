package com.gsnms.server.dto.advanceResponse.tcpip;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpIpGlobalCfgDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    @JsonProperty(value = "Tcp Default Mss")
    private Object tcp_default_mss;
    public TcpIpGlobalCfgDTO(Map<String, Object> stringObjectMap) {
        this.tcp_default_mss = stringObjectMap.getOrDefault("tcp_default_mss", "1460");
    }
    }
