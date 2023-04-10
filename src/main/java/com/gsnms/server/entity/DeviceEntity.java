package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "device")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceEntity {

    @Id
    private String id;

    private String deviceIp;

    private String previousOsVersion;

    private String osVersion;

}
