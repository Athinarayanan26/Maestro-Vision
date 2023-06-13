package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemProcessDTO {

    List<ThermalListDTO> thermalList;

    List<FanListDTO> fanList;

    List<PsuListDTO> psuList;

    List<PiuListDTO> piuList;

    List<TransceiverListDTO> transceiverList;

    List<SystemListDTO> sysList;


}
