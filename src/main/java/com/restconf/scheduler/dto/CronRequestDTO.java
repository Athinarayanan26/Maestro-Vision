package com.restconf.scheduler.dto;

import lombok.Data;

@Data
public class CronRequestDTO {

    private String cronExpression;
}
