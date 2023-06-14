package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TransceiverListDTO {

    @JsonProperty("name")
    private String name;

    @JsonProperty("type")
    private String type;

    private TransceiverDTO transceiver;

    public TransceiverListDTO(JSONObject systemInfos, List<TransceiverDTO> transceiver) {
        this.name = systemInfos.get("name").toString();
        this.type = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("type").toString() : null;
        this.transceiver = transceiver.get(0);
    }
}
