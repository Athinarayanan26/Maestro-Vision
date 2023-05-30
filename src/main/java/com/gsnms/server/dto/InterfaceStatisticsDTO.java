package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceStatisticsDTO {

    private String interfaceName;

    private CounterDTO counter;

    private Boolean isXconnect = false;

    private XconnectDTO xconnectDTO;

}
