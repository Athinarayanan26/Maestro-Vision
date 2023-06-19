package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemVersionDTO {

    private VersionDetailDTO versionDetail;

    private HardwareDetailDTO hardwareDetail;
}


