package com.gsnms.server.dto;

import com.gsnms.server.entity.DeviceProcessEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CustomOidResponseDTO {

    private String name;

    private String oid;

    private String value;

    private String timestamp;

    public CustomOidResponseDTO(DeviceProcessEntity deviceProcessEntity, CustomOidResponseDTO customOidResponseDTO) {
        this.oid = customOidResponseDTO.getOid();
        this.name = customOidResponseDTO.getName();
        this.value = customOidResponseDTO.getValue();
        this.timestamp = deviceProcessEntity.getTimestamp().toString();
    }

    public CustomOidResponseDTO(String name, String oid) {
        this.name = name;
        this.oid = oid;
    }
}
