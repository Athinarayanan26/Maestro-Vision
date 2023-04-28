package com.gsnms.server.dto;

import lombok.Data;

import java.util.List;

@Data
public class DeviceListRequestDTO {

    private List<String> deviceId;
}
