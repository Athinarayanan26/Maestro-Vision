package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ImageUpgradeRequestDTO {

    private String deviceId;

    private String path;

    private Boolean skipMigration;

    private String imageVersion;

    private Boolean reboot;

    private String username;

    private String password;

    private String copiedImagePath;
}