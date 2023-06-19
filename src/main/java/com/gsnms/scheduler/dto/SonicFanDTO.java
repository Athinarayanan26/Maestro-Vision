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
public class SonicFanDTO {

    private String direction;

    private String drawerName;

    private String model;

    private String serial;

    private String name;

    private String presence;

    private String status;

    private String speed;

    private String speedTolerance;

    private String speedTarget;

    private String isReplaceable;

    private String timestamp;

    private String ledStatus;

    private String fanName;

    public static List<SonicFanDTO> getFanList(JSONArray fanInfo) {
        List<SonicFanDTO> sonicFanDTOList = new ArrayList<>();
        for (int i = 0; i < fanInfo.length(); i++) {
            JSONObject fanObj = fanInfo.getJSONObject(i);
            SonicFanDTO sonicFanDTO = new SonicFanDTO();
            sonicFanDTO.setDirection(fanObj.has("direction") ? fanObj.getString("direction") : "");
            sonicFanDTO.setDrawerName(fanObj.has("drawer_name") ? fanObj.getString("drawer_name") : "");
            sonicFanDTO.setModel(fanObj.has("model") ? fanObj.getString("model") : "");
            sonicFanDTO.setSerial(fanObj.has("serial") ? fanObj.getString("serial") : "");
            sonicFanDTO.setName(fanObj.has("name") ? fanObj.getString("name") : "");
            sonicFanDTO.setPresence(fanObj.has("presence") ? fanObj.getString("presence") : "");
            sonicFanDTO.setStatus(fanObj.has("status") ? fanObj.getString("status") : "");
            sonicFanDTO.setSpeed(fanObj.has("speed") ? fanObj.getString("speed") : "");
            sonicFanDTO.setSpeedTolerance(fanObj.has("speed_tolerance") ? fanObj.getString("speed_tolerance") : "");
            sonicFanDTO.setSpeedTarget(fanObj.has("speed_target") ? fanObj.getString("speed_target") : "");
            sonicFanDTO.setIsReplaceable(fanObj.has("is_replaceable") ? fanObj.getString("is_replaceable") : "");
            sonicFanDTO.setTimestamp(fanObj.has("timestamp") ? fanObj.getString("timestamp") : "");
            sonicFanDTO.setLedStatus(fanObj.has("led_status") ? fanObj.getString("led_status") : "");
            sonicFanDTO.setFanName(fanObj.has("fan_name") ? fanObj.getString("fan_name") : "");
            sonicFanDTOList.add(sonicFanDTO);
        }
        return sonicFanDTOList;
    }
}
