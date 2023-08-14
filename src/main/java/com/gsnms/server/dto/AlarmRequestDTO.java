package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlarmRequestDTO {

    private String deviceId;

    private String name;

    private Integer pageNo;

    private Integer pageSize;

    private Boolean isLatest;

    private String keyword;

}
