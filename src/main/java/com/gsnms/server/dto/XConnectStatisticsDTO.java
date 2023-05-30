package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class XConnectStatisticsDTO {

    private Object port1;

    private Object port2;

    private Object backup1;

    private Object backup2;

    private Boolean mode;
}
