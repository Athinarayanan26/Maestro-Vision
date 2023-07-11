package com.gsnms.server.dto;

import lombok.Data;

import java.util.List;

@Data
public class OperationRequestDTO {

    private String deviceId;

    private String connectionName;

    private String port1;

    private String port2;

    private String backup1;

    private String backup2;

    private Boolean mode;

    private Object links;

    private Object nodes;

    private Boolean isDeleted;

    private List<String> mapList;
}
