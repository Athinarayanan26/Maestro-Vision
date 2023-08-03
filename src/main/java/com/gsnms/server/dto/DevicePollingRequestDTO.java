
package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DevicePollingRequestDTO {

    private String devicePollingId;

    private Integer devicePollingInterval;

    private Integer devicePollingProcessInterval;

    private String syslogId;
}