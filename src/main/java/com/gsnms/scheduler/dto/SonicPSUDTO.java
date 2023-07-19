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
public class SonicPSUDTO {

        private String presence;

        private String status;

        private String name;

        private String model;

        private String serial;

        private String revision;

        private String temp;

        private String tempThreshold;

        private String voltage;

        private String voltageMinThreshold;

    private String voltageMaxThreshold;

    private String current;

    private String power;

    private String powerWarningSuppressThreshold;

    private String powerCriticalThreshold;

    private String powerOverload;

    private String isReplaceable;

    private String inputCurrent;

    private String inputVoltage;

    private String maxPower;

    private String ledStatus;

    public static List<SonicPSUDTO> getPSUList(JSONArray psuInfo) {
        List<SonicPSUDTO> sonicPSUDTOList = new ArrayList<>();
        for (int i = 0; i < psuInfo.length(); i++) {
            JSONObject psuObj = psuInfo.getJSONObject(i);
            SonicPSUDTO sonicPSUDTO = new SonicPSUDTO();
            sonicPSUDTO.setPresence(psuObj.has("presence") ? psuObj.getString("presence") : "");
            sonicPSUDTO.setStatus(psuObj.has("status") ? psuObj.getString("status") : "");
            sonicPSUDTO.setName(psuObj.has("name") ? psuObj.getString("name") : "");
            sonicPSUDTO.setModel(psuObj.has("model") ? psuObj.getString("model") : "");
            sonicPSUDTO.setSerial(psuObj.has("serial") ? psuObj.getString("serial") : "");
            sonicPSUDTO.setIsReplaceable(psuObj.has("is_replaceable") ? psuObj.getString("is_replaceable") : "");
            sonicPSUDTO.setTemp(psuObj.has("temp") ? psuObj.getString("temp") : "");
            sonicPSUDTO.setTempThreshold(psuObj.has("temp_threshold") ? psuObj.getString("temp_threshold") : "");
            sonicPSUDTO.setInputVoltage(psuObj.has("input_voltage") ? psuObj.getString("input_voltage") : "");
            sonicPSUDTO.setInputCurrent(psuObj.has("input_current") ? psuObj.getString("input_current") : "");
            sonicPSUDTO.setLedStatus(psuObj.has("led_status") ? psuObj.getString("led_status") : "");
            sonicPSUDTO.setVoltage(psuObj.has("voltage") ? psuObj.getString("voltage") : "");
            sonicPSUDTO.setRevision(psuObj.has("revision") ? psuObj.getString("revision") : "");
            sonicPSUDTO.setVoltageMinThreshold(psuObj.has("voltage_min_threshold") ? psuObj.getString("voltage_min_threshold") : "");
            sonicPSUDTO.setVoltageMaxThreshold(psuObj.has("voltage_max_threshold") ? psuObj.getString("voltage_max_threshold") : "");
            sonicPSUDTO.setCurrent(psuObj.has("current") ? psuObj.getString("current") : "");
            sonicPSUDTO.setPower(psuObj.has("power") ? psuObj.getString("power") : "");
            sonicPSUDTO.setPowerWarningSuppressThreshold(psuObj.has("power_warning_suppress_threshold") ? psuObj.getString("power_warning_suppress_threshold") : "");
            sonicPSUDTO.setPowerCriticalThreshold(psuObj.has("power_critical_threshold") ? psuObj.getString("power_critical_threshold") : "");
            sonicPSUDTO.setPowerOverload(psuObj.has("power_overload") ? psuObj.getString("power_overload") : "");
            sonicPSUDTO.setMaxPower(psuObj.has("max_power") ? psuObj.getString("max_power") : "");
            sonicPSUDTOList.add(sonicPSUDTO);
        }
        return sonicPSUDTOList;
    }
}
