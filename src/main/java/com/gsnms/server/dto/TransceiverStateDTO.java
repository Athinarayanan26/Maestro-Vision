package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TransceiverStateDTO {

    private String presence;

    private String portModel;

    private String portSerial;

    private String vendor;

    private String formFactor;

    private String sffModuleType;

    private String rxLos1;

    private String rxLos2;

    private String rxLos3;

    private String rxLos4;

    private String rxPower1;

    private String rxPower2;

    private String rxPower3;

    private String rxPower4;

    private String txPower1;

    private String txPower2;

    private String txPower3;

    private String txPower4;
}
