package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardUptimeDTO {

    private Map<String, String> lessThanDay;

    private Map<String, String> days;

    private Map<String, String> weeks;

    private Map<String, String> months;

}
