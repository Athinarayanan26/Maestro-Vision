package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PsuStateDTO {

    private String psuState;

    private String psuStatus;

    private String model;

    private String serial;

    private String inputVoltage;

    private String outputVoltage;

    private String inputCurrent;

    private String outputCurrent;

    private String inputPower;

    private String outputPower;
}
