package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class XconnectResponseDTO {

    private String deviceId;

    private Object nodes;

    private Object links;
}
