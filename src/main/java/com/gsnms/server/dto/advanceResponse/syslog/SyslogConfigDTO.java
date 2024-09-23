package com.gsnms.server.dto.advanceResponse.syslog;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class SyslogConfigDTO {

    @JsonProperty("Remote")
    private List<RemoteSyslogConfigDTO> remote;

    @JsonProperty(value = "Rsyslog Config")
    private String rsyslog_config;


    public SyslogConfigDTO(Map<String, Object> stringObjectMap) {
        this.remote = new ArrayList<>();
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.rsyslog_config = stringObjectMap.containsKey("rsyslog_config") ?advanceCommonUtils.convertToString(stringObjectMap.get("rsyslog_config")) : "";
        RemoteSyslogConfigDTO remoteSyslogConfigDTO = new RemoteSyslogConfigDTO(stringObjectMap);
        this.remote.add(remoteSyslogConfigDTO);
    }
}
