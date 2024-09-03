package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class TcpEncapStatDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Servers")
    private TcpEncapStatServersDTO servers;

    @JsonProperty(value = "Intf")
    private TcpEncapStatIntfDTO intf;

    public TcpEncapStatDTO(Map<String, Object> configValue) {

        Map<String, Object> mapServerObj = (Map<String, Object>) configValue.get("servers");
        this.servers = new TcpEncapStatServersDTO(mapServerObj);

        Map<String, Object> mapIntfObj = (Map<String, Object>) configValue.get("intf");
        this.intf = new TcpEncapStatIntfDTO(mapIntfObj);


    }

}
