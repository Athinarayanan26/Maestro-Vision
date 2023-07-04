package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MapResponseDTO {

    private String mapId;

    private String from;

    private String to;

    private String pushVlan;
}
