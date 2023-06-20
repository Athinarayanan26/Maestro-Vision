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

    List<FanListDTO> fanList;

    List<PsuListDTO> psuList;

    List<PiuListDTO> piuList;

    List<TransceiverListDTO> transceiverList;

    List<SystemListDTO> sysList;


}
