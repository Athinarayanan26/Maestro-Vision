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

    private Object thermalList;

    private Object fanList;

    private Object psuList;

    private Object transceiverList;

    private List<SystemListDTO> sysList;

}
