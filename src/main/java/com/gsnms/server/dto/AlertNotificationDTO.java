package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlertNotificationDTO {

    private String id;

    private String teamsUrl;

    private String slackUrl;
}
