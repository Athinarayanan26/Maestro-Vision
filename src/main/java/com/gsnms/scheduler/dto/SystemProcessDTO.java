package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SystemProcessDTO {

    List<ThermalListDTO> thermalList;

    Object fanList;

    Object psuList;

    List<PiuListDTO> piuList;

    List<TransceiverListDTO> transceiverList;

    List<SystemListDTO> sysList;


}
