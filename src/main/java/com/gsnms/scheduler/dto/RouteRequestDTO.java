package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RouteRequestDTO {

    private String deviceId;

    private String routeIpAddress;

    private String routeNexthopIpAddress;

    private String mgmtIpAddress;

    private String mgmtGatewayIp;
}
