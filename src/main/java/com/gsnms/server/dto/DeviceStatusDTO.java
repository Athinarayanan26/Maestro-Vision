package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DeviceStatusDTO {

    private Integer reachableCount;

    private Integer notReachableCount;

    private List<String> reachableDevices;

    private List<String> notReachableDevices;
}
