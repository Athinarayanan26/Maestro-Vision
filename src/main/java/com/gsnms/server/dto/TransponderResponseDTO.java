package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TransponderResponseDTO {

    private String piuName;

    private String currentPreFecBer;

    private String currentSnr;
}
