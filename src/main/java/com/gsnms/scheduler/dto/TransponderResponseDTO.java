package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TransponderResponseDTO {

    private String piuName;

    private String currentPreFecBer;

    private String currentSnr;

    private String outputPower;

    private String temp;

    private String power;


    public TransponderResponseDTO(String piuName, JSONObject networkIfObj) {
        this.piuName = piuName;
        this.currentPreFecBer = networkIfObj.getString("current-pre-fec-ber");
        this.currentSnr = networkIfObj.get("current-snr").toString();
    }

    public static List<TransponderResponseDTO> getTransponderList(JSONArray modulesArray, Set<String> customGraphFieldList) {
        List<TransponderResponseDTO> transponderResponseDTOList = new ArrayList<>();
        for (int i = 0; i < modulesArray.length(); i++) {
            Map<String, Object> stateMap = modulesArray.getJSONObject(i).getJSONObject("state").toMap();
            Map<String, Object> networkIfStateMap = modulesArray.getJSONObject(i).getJSONObject("network-interface").getJSONObject("state").toMap();
            TransponderResponseDTO transponderResponseDTO = new TransponderResponseDTO();
            transponderResponseDTO.setPiuName(modulesArray.getJSONObject(i).getString("name"));
            transponderResponseDTO.setCurrentSnr(networkIfStateMap.get("current-snr").toString());
            for (Map.Entry<String, Object> state : stateMap.entrySet()) {
                if (customGraphFieldList != null && customGraphFieldList.contains(state.getKey())) {
                    if (state.getKey().equalsIgnoreCase("temp"))
                        transponderResponseDTO.setTemp(stateMap.get(state.getKey()).toString());
                    else if (state.getKey().equalsIgnoreCase("power"))
                        transponderResponseDTO.setPower(stateMap.get(state.getKey()).toString());
                }
            }
            for (Map.Entry<String, Object> state : networkIfStateMap.entrySet()) {
                if (customGraphFieldList != null && customGraphFieldList.contains(state.getKey())) {
                    if (state.getKey().equalsIgnoreCase("output-power"))
                        transponderResponseDTO.setOutputPower(networkIfStateMap.get(state.getKey()).toString());
                }
            }
            transponderResponseDTOList.add(transponderResponseDTO);
        }
        return transponderResponseDTOList;
    }
}
