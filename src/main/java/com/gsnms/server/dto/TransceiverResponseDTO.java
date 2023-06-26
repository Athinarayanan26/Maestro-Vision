package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TransceiverResponseDTO {

    private String name;

//    private String type;

    private String presence;

//    private String portModel;
//
//    private String portSerial;
//
//    private String vendor;
//
//    private String formFactor;
//
//    private String sffModuleType;
//
//    private String rxLos1;
//
//    private String rxLos2;
//
//    private String rxLos3;
//
//    private String rxLos4;
//
//    private String rxPower1;
//
//    private String rxPower2;
//
//    private String rxPower3;
//
//    private String rxPower4;
//
//    private String txPower1;
//
//    private String txPower2;
//
//    private String txPower3;
//
//    private String txPower4;

    public static List<TransceiverResponseDTO> getTransceiverList(List<TransceiverListDTO> transceiverList) {
            List<TransceiverResponseDTO> transceiverResponseDTOList = new ArrayList<>();
            transceiverList.forEach(transceiver -> {
                TransceiverResponseDTO transceiverResponseDTO = new TransceiverResponseDTO();
                transceiverResponseDTO.setName(transceiver.getName());
//                transceiverResponseDTO.setType(transceiver.getType());
//                transceiverResponseDTO.setFormFactor(transceiver.getTransceiver().getState().getFormFactor());
//                transceiverResponseDTO.setPortModel(transceiver.getTransceiver().getState().getPortModel());
                transceiverResponseDTO.setPresence(transceiver.getTransceiver().getState().getPresence());
//                transceiverResponseDTO.setPortSerial(transceiver.getTransceiver().getState().getPortSerial());
//                transceiverResponseDTO.setVendor(transceiver.getTransceiver().getState().getVendor());
//                transceiverResponseDTO.setSffModuleType(transceiver.getTransceiver().getState().getSffModuleType());
//                transceiverResponseDTO.setRxLos1(transceiver.getTransceiver().getState().getRxLos1());
//                transceiverResponseDTO.setRxLos2(transceiver.getTransceiver().getState().getRxLos2());
//                transceiverResponseDTO.setRxLos3(transceiver.getTransceiver().getState().getRxLos3());
//                transceiverResponseDTO.setRxLos4(transceiver.getTransceiver().getState().getRxLos4());
//                transceiverResponseDTO.setRxPower1(transceiver.getTransceiver().getState().getRxPower1());
//                transceiverResponseDTO.setRxPower2(transceiver.getTransceiver().getState().getRxPower2());
//                transceiverResponseDTO.setRxPower3(transceiver.getTransceiver().getState().getRxPower3());
//                transceiverResponseDTO.setRxPower4(transceiver.getTransceiver().getState().getRxPower4());
//                transceiverResponseDTO.setTxPower1(transceiver.getTransceiver().getState().getTxPower1());
//                transceiverResponseDTO.setTxPower2(transceiver.getTransceiver().getState().getTxPower2());
//                transceiverResponseDTO.setTxPower3(transceiver.getTransceiver().getState().getTxPower3());
//                transceiverResponseDTO.setTxPower4(transceiver.getTransceiver().getState().getTxPower4());
                transceiverResponseDTOList.add(transceiverResponseDTO);
            });
            return transceiverResponseDTOList;
    }
}
