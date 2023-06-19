package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class VersionDetailDTO {

    private String buildVersion;

    private String debianVersion;

    private String kernelVersion;

//    private String
}
