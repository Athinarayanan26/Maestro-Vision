package com.gsnms.scheduler.dto;

import lombok.Data;

@Data
public class DevicePingStatusDTO {

    private String status;

    private String pingDelay;
}
