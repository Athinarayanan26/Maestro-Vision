package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PortChannelDTO {

    private List<String> ethernet;

    private String admin_status;

    private String deviceId;

    private String groupId;

    private Boolean isUpdate;
}
