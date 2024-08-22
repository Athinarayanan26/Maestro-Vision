package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.entity.advance.AdvanceDeviceEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.domain.Page;

@Document(collection = "alldevices")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AllDevicesEntity {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private AdvanceDeviceEntity advanceDeviceEntity;

    private DevicesEntity devicesEntity;

}
