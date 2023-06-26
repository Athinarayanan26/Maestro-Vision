package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PSUResDTO {

    private String name;

    private String type;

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

    private String presence;

    private String capacity;

    private String mfrId;

    private String numFans;

    private String isReplaceable;

    private String temp;

    private String tempThreshold;

    private String outputVoltageMinThreshold;

    private String outputVoltageMaxThreshold;


    public static Object getPSUList(List<PsuListDTO> psuList) {
        List<PSUResDTO> psuResDTOList = new ArrayList<>();
        psuList.forEach(psu -> {
            PSUResDTO psuResDTO = new PSUResDTO();
            psuResDTO.setName(psu.getName());
            psuResDTO.setType(psu.getType());
            psuResDTO.setPsuState(psu.getPsu().getState().getPsuState());
            psuResDTO.setPsuStatus(psu.getPsu().getState().getPsuStatus().equalsIgnoreCase("RUNNING") ? "true" : "false");
            psuResDTO.setModel(psu.getPsu().getState().getModel());
            psuResDTO.setSerial(psu.getPsu().getState().getSerial());
            psuResDTO.setInputVoltage(psu.getPsu().getState().getInputVoltage());
            psuResDTO.setOutputVoltage(psu.getPsu().getState().getOutputVoltage());
            psuResDTO.setInputCurrent(psu.getPsu().getState().getInputCurrent());
            psuResDTO.setOutputCurrent(psu.getPsu().getState().getOutputCurrent());
            psuResDTO.setInputPower(psu.getPsu().getState().getInputPower());
            psuResDTO.setOutputPower(psu.getPsu().getState().getOutputPower());
            psuResDTOList.add(psuResDTO);
        });
        return psuResDTOList;
    }

    public static Object getPSUListForSonic(List<SonicPSUDTO> psuInfo) {
        List<PSUResDTO> psuResDTOList = new ArrayList<>();
        psuInfo.forEach(psu -> {
            PSUResDTO psuResDTO = new PSUResDTO();
            psuResDTO.setName(psu.getName());
            psuResDTO.setPsuStatus(psu.getStatus());
            psuResDTOList.add(psuResDTO);
        });
        return psuResDTOList;
    }
}
