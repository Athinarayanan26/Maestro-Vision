package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class HostIfRequestDTO {

    private String signalRate;

    private String fecType;

    private String loopbackType;

}
