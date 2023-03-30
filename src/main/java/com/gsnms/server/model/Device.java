package com.gsnms.server.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "device")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Device {

    @Id
    private String id;

    private String deviceIp;

    private String previousOsVersion;

    private String osVersion;

}
