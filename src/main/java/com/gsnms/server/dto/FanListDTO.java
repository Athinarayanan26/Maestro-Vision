package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.FanDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FanListDTO {

    private String name;

    private String type;

    private String description;

    private FanDTO fan;

}
