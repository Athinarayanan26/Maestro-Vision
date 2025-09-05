package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicPortChannelInterfaceList {

    private String name;

    private String adminStatus;

    private List<String> memberPorts;

    private String speed;

}
