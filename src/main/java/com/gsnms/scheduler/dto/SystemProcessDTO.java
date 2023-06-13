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

    List<SystemInfoDTO> thermalList;

    List<SystemInfoDTO> fanList;

    List<SystemInfoDTO> psuList;

    List<SystemInfoDTO> piuList;

    List<SystemInfoDTO> transceiverList;

    List<SystemProcessDTO> sysList;


}
