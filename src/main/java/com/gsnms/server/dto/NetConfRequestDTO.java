package com.gsnms.server.dto;

import lombok.Data;

@Data
public class NetConfRequestDTO {

    private String command;

    private String commandText;

    private String host;

    private String password;

    private String user;
}
