package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PiuStateDTO {

    private String piuStatus;

    private String piuType;

    private String cfp2Presence;
}
