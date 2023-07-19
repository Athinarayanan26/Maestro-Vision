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
public class SonicTransceiverDTO {

    private String name;

    private String transceiverType;

    private String presence;

    private String portModel;

    private String portSerial;

    private String vendor;

    private String type;

    private String rxPower1;

    private String rxPower2;

    private String rxPower3;

    private String rxPower4;

    private String txPower1;

    private String txPower2;

    private String txPower3;

    private String txPower4;

    public static  List<SonicTransceiverDTO> getTransceiverList(List<SonicTransceiverDTO> transceiverInfo) {
        List<SonicTransceiverDTO> sonicTransceiverDTOList = new ArrayList<>();
        transceiverInfo.forEach(transceiver ->{
            SonicTransceiverDTO sonicTransceiverDTO = new SonicTransceiverDTO();
            sonicTransceiverDTO.setName(transceiver.getName());
            sonicTransceiverDTO.setTransceiverType(transceiver.getTransceiverType());
            sonicTransceiverDTO.setPresence(transceiver.getPresence());
            sonicTransceiverDTO.setPortModel(transceiver.getPortModel());
            sonicTransceiverDTO.setPortSerial(transceiver.getPortSerial());
            sonicTransceiverDTO.setVendor(transceiver.getVendor());
            sonicTransceiverDTO.setType(transceiver.getType());
            sonicTransceiverDTO.setRxPower1(transceiver.getRxPower1());
            sonicTransceiverDTO.setRxPower2(transceiver.getRxPower2());
            sonicTransceiverDTO.setRxPower3(transceiver.getRxPower3());
            sonicTransceiverDTO.setRxPower4(transceiver.getRxPower4());
            sonicTransceiverDTO.setTxPower1(transceiver.getTxPower1());
            sonicTransceiverDTO.setTxPower2(transceiver.getTxPower2());
            sonicTransceiverDTO.setTxPower3(transceiver.getTxPower3());
            sonicTransceiverDTO.setTxPower4(transceiver.getTxPower4());
            sonicTransceiverDTOList.add(sonicTransceiverDTO);
        });
        return sonicTransceiverDTOList;

    }
}

