package com.restconf.scheduler;

import lombok.Data;

@Data
public class CronRequestDTO {

    private String cronExpression;
}
