package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TransceiverListDTO {

    private String name;

    private String type;

    private TransceiverDTO transceiver;
}
