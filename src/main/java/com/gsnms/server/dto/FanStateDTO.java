package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FanStateDTO {

    private Long rpm;

    private String fanStatus;

    private Long percentage;

    private String direction;

    private String fanState;
}
