package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TransponderResponseDTO {

    private String currentPreFecBer;

    private String currentSnr;

    public TransponderResponseDTO(JSONObject networkIfObj) {
        this.currentPreFecBer = networkIfObj.getString("current-pre-fec-ber");
        this.currentSnr = networkIfObj.get("current-snr").toString();
    }
}
