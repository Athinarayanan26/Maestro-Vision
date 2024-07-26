package com.gsnms.scheduler.dto.advancePacketBroker;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceTcpEncapConfigDTO {
    private int listenPort;
    private String passthroughIntf;
    private int passthroughServerId;
    private boolean serverOn;

    public InterfaceTcpEncapConfigDTO(JSONObject jsonObject) {
        if (jsonObject != null) {
            this.listenPort = jsonObject.optInt("listen_port", 0);
            this.passthroughIntf = jsonObject.optString("passthrough_intf", "");
            this.passthroughServerId = jsonObject.optInt("passthrough_server_id", 0);
            this.serverOn = jsonObject.optBoolean("server_on", false);
        }
    }
}
