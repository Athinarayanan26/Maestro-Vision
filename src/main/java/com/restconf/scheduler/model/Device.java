package com.restconf.scheduler.model;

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

    private String deviceId;

    private String osVersion;

    private Object interfaces;

    private Object lldp;
}
