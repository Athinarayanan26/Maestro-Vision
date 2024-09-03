package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceIngressConfigDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpEncapConfigDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Servers")
    private TcpEncapConfigServersDTO servers;

    @JsonProperty(value = "Intf")
    private TcpEncapConfigIntfDTO intf;

    public TcpEncapConfigDTO(Map<String, Object> configValue) {

        Map<String, Object> mapServerObj = (Map<String, Object>) configValue.get("servers");
        this.servers = new TcpEncapConfigServersDTO(mapServerObj);

        Map<String, Object> mapIntfObj = (Map<String, Object>) configValue.get("servers");
        this.intf = new TcpEncapConfigIntfDTO(mapIntfObj);


    }

}
