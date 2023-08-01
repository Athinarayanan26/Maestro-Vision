package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlarmDTO {

    private Instant firstEvent;

    private Instant lastEvent;

    private String severity;

    private String currentStatus;

    private String value;

    private String alaramDesc;

}
