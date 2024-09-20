package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpEncapConfigIntfListDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String interfaceId;

    @JsonProperty(value = "Passthrough Server ID")
    private Object passthrough_server_id;

    @JsonProperty(value = "Passthrough Intf")
    private Object passthrough_intf;

    @JsonProperty(value = "Server On")
    private Object server_on;

    @JsonProperty(value = "Listen Port")
    private Object listen_port;
    public TcpEncapConfigIntfListDTO(Map<String, Object> mapIntfObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.passthrough_server_id = mapIntfObj.getOrDefault("passthrough_server_id", "0");
        this.passthrough_intf = mapIntfObj.containsKey("passthrough_intf") ?advanceCommonUtils.convertToString(mapIntfObj.get("passthrough_intf")) : "null";
        this.server_on = mapIntfObj.getOrDefault("server_on", "false");
        this.listen_port = mapIntfObj.getOrDefault("listen_port", "0");

    }
}
