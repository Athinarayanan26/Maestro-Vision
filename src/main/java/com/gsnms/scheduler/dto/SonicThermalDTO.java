package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicThermalDTO {

    private String name;

    private String temperature;

    private String minimumTemperature;

    private String maximumTemperature;

    private String highThreshold;

    private String lowThreshold;

    private String warningStatus;

    private String criticalHighThreshold;

    private String criticalLowThreshold;

    private String isReplaceable;

    private String timestamp;

    private String alarms;

    public static List<SonicThermalDTO> getThermalList(JSONArray thermalInfo) {
        List<SonicThermalDTO> sonicThermalDTOList = new ArrayList<>();
        for (int i = 0; i < thermalInfo.length(); i++) {
            JSONObject thermalObj = thermalInfo.getJSONObject(i);
            SonicThermalDTO sonicThermalDTO = new SonicThermalDTO();
            sonicThermalDTO.setName(thermalObj.has("name") ? thermalObj.getString("name") : "");
            sonicThermalDTO.setTemperature(thermalObj.has("temperature") ? thermalObj.getString("temperature") : "");
            sonicThermalDTO.setMinimumTemperature(thermalObj.has("minimum_temperature") ? thermalObj.getString("minimum_temperature") : "");
            sonicThermalDTO.setMaximumTemperature(thermalObj.has("maximum_temperature") ? thermalObj.getString("maximum_temperature") : "");
            sonicThermalDTO.setHighThreshold(thermalObj.has("high_threshold") ? thermalObj.getString("high_threshold") : "");
            sonicThermalDTO.setLowThreshold(thermalObj.has("low_threshold") ? thermalObj.getString("low_threshold") : "");
            sonicThermalDTO.setWarningStatus(thermalObj.has("warning_status") ? thermalObj.getString("warning_status") : "");
            sonicThermalDTO.setCriticalHighThreshold(thermalObj.has("critical_high_threshold") ? thermalObj.getString("critical_high_threshold") : "");
            sonicThermalDTO.setCriticalLowThreshold(thermalObj.has("critical_low_threshold") ? thermalObj.getString("critical_low_threshold") : "");
            sonicThermalDTO.setIsReplaceable(thermalObj.has("is_replaceable") ? thermalObj.getString("is_replaceable") : "");
            sonicThermalDTO.setTimestamp(thermalObj.has("timestamp") ? thermalObj.getString("timestamp") : "");
            sonicThermalDTO.setAlarms(thermalObj.has("alarms") ? thermalObj.getString("alarms") : "");
            sonicThermalDTOList.add(sonicThermalDTO);
        }
        return sonicThermalDTOList;
    }
}
