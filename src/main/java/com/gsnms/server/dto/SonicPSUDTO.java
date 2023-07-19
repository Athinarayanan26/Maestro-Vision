package com.gsnms.server.dto;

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

    private String name;

    private String presence;

    private String status;

    private String model;

    private String serial;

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

    private String revision;

}
