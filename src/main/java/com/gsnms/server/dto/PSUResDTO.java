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

    private Boolean psuStatus;

    private String model;

    private String serial;

    private String inputVoltage;

    private String outputVoltage;

    private String inputCurrent;

    private String outputCurrent;

    private String inputPower;

    private String outputPower;

    private String presence;

    private String capacity;

    private String mfrId;

    private String numFans;

    private String isReplaceable;

    private String temp;

    private String tempThreshold;

    private String outputVoltageMinThreshold;

    private String outputVoltageMaxThreshold;

    private String ledStatus;

    public static Object getPSUList(List<PsuListDTO> psuList) {
        List<PSUResDTO> psuResDTOList = new ArrayList<>();
        psuList.forEach(psu -> {
            PSUResDTO psuResDTO = new PSUResDTO();
            psuResDTO.setName(psu.getName());
            psuResDTO.setType(psu.getType());
            psuResDTO.setPsuState(psu.getPsu().getState().getPsuState());
            psuResDTO.setPsuStatus(psu.getPsu().getState().getPsuStatus().equalsIgnoreCase("RUNNING") ? true : false);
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

//    public static Object getPSUListForSonic(List<SonicPSUDTO> psuInfo) {
//        List<PSUResDTO> psuResDTOList = new ArrayList<>();
//        psuInfo.forEach(psu -> {
//            PSUResDTO psuResDTO = new PSUResDTO();
//            psuResDTO.setName(psu.getName());
//            psuResDTO.setPsuStatus(psu.getStatus().equalsIgnoreCase("true") ? true : false);
//            psuResDTO.setPresence(psu.getPresence());
//            psuResDTO.setCapacity(psu.getCapacity());
//            psuResDTO.setModel(psu.getModel());
//            psuResDTO.setMfrId(psu.getMfrId());
//            psuResDTO.setSerial(psu.getSerial());
//            psuResDTO.setType(psu.getType());
//            psuResDTO.setNumFans(psu.getNumFans());
//            psuResDTO.setIsReplaceable(psu.getIsReplaceable());
//            psuResDTO.setTemp(psu.getTemp());
//            psuResDTO.setTempThreshold(psu.getTempThreshold());
//            psuResDTO.setOutputCurrent(psu.getOutputCurrent());
//            psuResDTO.setOutputVoltage(psu.getOutputVoltage());
//            psuResDTO.setOutputVoltageMinThreshold(psu.getOutputVoltageMinThreshold());
//            psuResDTO.setOutputVoltageMaxThreshold(psu.getOutputVoltageMaxThreshold());
//            psuResDTO.setInputVoltage(psu.getInputVoltage());
//            psuResDTO.setInputCurrent(psu.getInputCurrent());
//            psuResDTO.setInputPower(psu.getInputPower());
//            psuResDTO.setLedStatus(psu.getLedStatus());
//            psuResDTOList.add(psuResDTO);
//        });
//        return psuResDTOList;
//    }
}
