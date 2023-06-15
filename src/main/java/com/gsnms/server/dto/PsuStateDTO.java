package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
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

    private Long inputVoltage;

    private Long outputVoltage;

    private Long inputCurrent;

    private Long outputCurrent;

    private Long inputPower;

    private Long outputPower;
}
