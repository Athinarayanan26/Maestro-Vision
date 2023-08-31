package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "device_license")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceLicenseEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String licenseKey;

    private Boolean isVerified;

    private String status;

    private String supportEndDate;
}
