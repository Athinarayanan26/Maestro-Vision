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

    private String presence;

    public static List<TransceiverResponseDTO> getTransceiverList(List<TransceiverListDTO> transceiverList) {
            List<TransceiverResponseDTO> transceiverResponseDTOList = new ArrayList<>();
            transceiverList.forEach(transceiver -> {
                TransceiverResponseDTO transceiverResponseDTO = new TransceiverResponseDTO();
                transceiverResponseDTO.setName(transceiver.getName());
                transceiverResponseDTO.setPresence(transceiver.getTransceiver().getState().getPresence());
                transceiverResponseDTOList.add(transceiverResponseDTO);
            });
            return transceiverResponseDTOList;
    }
}
