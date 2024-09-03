package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpEncapConfigIntfDTO {

    @JsonProperty(value = "Passthrough Server ID")
    private Object passthroughServerId;

    @JsonProperty(value = "Passthrough Intf")
    private Object passthroughIntf;

    @JsonProperty(value = "Server On")
    private Object serverOn;

    @JsonProperty(value = "Listen Port")
    private Object listenPort;
    public TcpEncapConfigIntfDTO(Map<String, Object> mapIntfObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.passthroughServerId = mapIntfObj.getOrDefault("passthrough_server_id", "0");
        this.passthroughIntf = mapIntfObj.containsKey("passthroughIntf") ?advanceCommonUtils.convertToString(mapIntfObj.get("passthroughIntf")) : "null";
        this.serverOn = mapIntfObj.getOrDefault("server_on", "false");
        this.listenPort = mapIntfObj.getOrDefault("listen_port", "0");

    }
}
