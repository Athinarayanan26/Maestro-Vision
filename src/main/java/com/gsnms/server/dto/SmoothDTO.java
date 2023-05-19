package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SmoothDTO {

    private Boolean enabled = false;

    private String type = null;

    private String roundness = null;
}
