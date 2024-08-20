package com.gsnms.server.dto.advanceResponse.interfaces;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceTcpEncapConfigDTO {
    @JsonProperty(value = "Listen Port")
    private String listen_port;
    @JsonProperty(value = "Passthrough Intf")
    private String passthrough_intf;
    @JsonProperty(value = "Passthrough Server Id")
    private String passthrough_server_id;
    @JsonProperty(value = "Server On")
    private String server_on;

    public InterfaceTcpEncapConfigDTO(Map<String, Object> dynamicValue) {

            this.listen_port = getStringFromMap(dynamicValue, "listen_port");
            this.passthrough_intf = getStringFromMap(dynamicValue, "passthrough_intf");
            this.passthrough_server_id = getStringFromMap(dynamicValue, "passthrough_server_id");
            this.server_on = getStringFromMap(dynamicValue, "server_on");
    }
    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }
}
