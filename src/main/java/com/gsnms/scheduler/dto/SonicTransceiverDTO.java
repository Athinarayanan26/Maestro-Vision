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

    public static List<SonicTransceiverDTO> getTransceiverList(JSONArray transceiverInfo) {
        List<SonicTransceiverDTO> sonicTransceiverDTOList = new ArrayList<>();
        for (int i = 0; i < transceiverInfo.length(); i++) {
            JSONObject transceiverObj = transceiverInfo.getJSONObject(i);
            JSONObject tranceiverStateObj = transceiverObj.getJSONObject("transceiver_state");
            SonicTransceiverDTO sonicTransceiverDTO = new SonicTransceiverDTO();
            sonicTransceiverDTO.setName(transceiverObj.has("name") ? transceiverObj.getString("name") : "");

            sonicTransceiverDTO.setTransceiverType(transceiverObj.has("type") ? transceiverObj.getString("type") : "");
            sonicTransceiverDTO.setPresence(tranceiverStateObj.has("presence") ? tranceiverStateObj.get("presence").toString() : "");
            sonicTransceiverDTO.setPortModel(tranceiverStateObj.has("port_model") ? tranceiverStateObj.get("port_model").toString() : "");
            sonicTransceiverDTO.setPortSerial(tranceiverStateObj.has("port_serial") ? tranceiverStateObj.get("port_serial").toString() : "");
            sonicTransceiverDTO.setVendor(tranceiverStateObj.has("vendor") ? tranceiverStateObj.get("vendor").toString() : "");
            sonicTransceiverDTO.setRxPower1(tranceiverStateObj.has("rxPower1") ? tranceiverStateObj.get("rxPower1").toString() : "");
            sonicTransceiverDTO.setRxPower2(tranceiverStateObj.has("rxPower2") ? tranceiverStateObj.get("rxPower2").toString() : "");
            sonicTransceiverDTO.setRxPower3(tranceiverStateObj.has("rxPower3") ? tranceiverStateObj.get("rxPower3").toString() : "");
            sonicTransceiverDTO.setRxPower4(tranceiverStateObj.has("rxPower4") ? tranceiverStateObj.get("rxPower4").toString() : "");
            sonicTransceiverDTO.setTxPower1(tranceiverStateObj.has("txPower1") ? tranceiverStateObj.get("txPower1").toString() : "");
            sonicTransceiverDTO.setTxPower2(tranceiverStateObj.has("txPower2") ? tranceiverStateObj.get("txPower2").toString() : "");
            sonicTransceiverDTO.setTxPower3(tranceiverStateObj.has("txPower3") ? tranceiverStateObj.get("txPower3").toString() : "");
            sonicTransceiverDTO.setTxPower4(tranceiverStateObj.has("txPower4") ? tranceiverStateObj.get("txPower4").toString() : "");

            sonicTransceiverDTOList.add(sonicTransceiverDTO);
        }
        return sonicTransceiverDTOList;
    }
}

