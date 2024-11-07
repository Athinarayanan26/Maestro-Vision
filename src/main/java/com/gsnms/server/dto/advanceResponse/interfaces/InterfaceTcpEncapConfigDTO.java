package com.gsnms.server.dto.advanceResponse.interfaces;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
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

    public Object toPutMap() {
        Map<String, Object> map = new HashMap<>();

        System.out.println("mapping in reass"+this.listen_port);



        if (this.listen_port != null) {
            //    map.put("Listen Port", this.listen_port);
            map.put("listen_port", this.listen_port);
            System.out.println("porting"+this.listen_port);
        }

        // if (this.passthrough_intf != null) {
        //  map.put("Passthrough Intf", this.passthrough_intf);
        map.put("passthrough_intf", this.passthrough_intf);
        //}

        if (this.passthrough_server_id != null) {
            //   map.put("Passthrough Server Id", this.passthrough_server_id);
            map.put("passthrough_server_id", this.passthrough_server_id);
        }

        if (this.server_on != null) {
            // map.put("Server On", this.server_on);

            map.put("server_on", this.server_on);
        }

        System.out.println("map in tcp"+map);

        return map;

    }
}
