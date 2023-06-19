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

        private String capacity;

        private String model;

        private String mfrId;

        private String serial;

        private String type;

        private String numFans;

        private String isReplaceable;

        private String temp;

        private String tempThreshold;

        private String outputVoltage;

        private String outputVoltageMinThreshold;

    private String outputVoltageMaxThreshold;

    private String outputCurrent;

    private String outputPower;

    private String inputVoltage;

    private String inputCurrent;

    private String inputPower;

    private String ledStatus;

    public static List<SonicPSUDTO> getPSUList(JSONArray psuInfo) {
        List<SonicPSUDTO> sonicPSUDTOList = new ArrayList<>();
        for (int i = 0; i < psuInfo.length(); i++) {
            JSONObject psuObj = psuInfo.getJSONObject(i);
            SonicPSUDTO sonicPSUDTO = new SonicPSUDTO();
            sonicPSUDTO.setPresence(psuObj.has("presence") ? psuObj.getString("presence") : "");
            sonicPSUDTO.setStatus(psuObj.has("status") ? psuObj.getString("status") : "");
            sonicPSUDTO.setName(psuObj.has("name") ? psuObj.getString("name") : "");
            sonicPSUDTO.setCapacity(psuObj.has("capacity") ? psuObj.getString("capacity") : "");
            sonicPSUDTO.setModel(psuObj.has("model") ? psuObj.getString("model") : "");
            sonicPSUDTO.setMfrId(psuObj.has("mfr_id") ? psuObj.getString("mfr_id") : "");
            sonicPSUDTO.setSerial(psuObj.has("serial") ? psuObj.getString("serial") : "");
            sonicPSUDTO.setType(psuObj.has("type") ? psuObj.getString("type") : "");
            sonicPSUDTO.setNumFans(psuObj.has("num_fans") ? psuObj.getString("num_fans") : "");
            sonicPSUDTO.setIsReplaceable(psuObj.has("is_replaceable") ? psuObj.getString("is_replaceable") : "");
            sonicPSUDTO.setTemp(psuObj.has("temp") ? psuObj.getString("temp") : "");
            sonicPSUDTO.setTempThreshold(psuObj.has("temp_threshold") ? psuObj.getString("temp_threshold") : "");
            sonicPSUDTO.setOutputVoltage(psuObj.has("output_voltage") ? psuObj.getString("output_voltage") : "");
            sonicPSUDTO.setOutputVoltageMinThreshold(psuObj.has("output_voltage_min_threshold") ? psuObj.getString("output_voltage_min_threshold") : "");
            sonicPSUDTO.setOutputVoltageMaxThreshold(psuObj.has("output_voltage_max_threshold") ? psuObj.getString("output_voltage_max_threshold") : "");
            sonicPSUDTO.setOutputCurrent(psuObj.has("output_current") ? psuObj.getString("output_current") : "");
            sonicPSUDTO.setInputVoltage(psuObj.has("input_voltage") ? psuObj.getString("input_voltage") : "");
            sonicPSUDTO.setInputCurrent(psuObj.has("input_current") ? psuObj.getString("input_current") : "");
            sonicPSUDTO.setInputPower(psuObj.has("input_power") ? psuObj.getString("input_power") : "");
            sonicPSUDTO.setLedStatus(psuObj.has("led_status") ? psuObj.getString("led_status") : "");
            sonicPSUDTOList.add(sonicPSUDTO);
        }
        return sonicPSUDTOList;
    }
}
