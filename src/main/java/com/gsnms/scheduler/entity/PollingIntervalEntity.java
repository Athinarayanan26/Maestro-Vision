package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.scheduler.dto.RouteRequestDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "polling_interval_entity")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class PollingIntervalEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private Integer devicePollingInterval;

    private Integer deviceProcessPollingInterval;

    private String syslogId;

    private String mgmtIpAddress;

    private String mgmtGatewayIp;

    public PollingIntervalEntity(int devicePollingInterval, int deviceProcessPollingInterval) {
        this.devicePollingInterval = devicePollingInterval;
        this.deviceProcessPollingInterval = deviceProcessPollingInterval;
    }

    public static PollingIntervalEntity getPollingIntervalObject(Optional<PollingIntervalEntity> pollingIntervalEntityOptional, RouteRequestDTO requestDTO) {
        PollingIntervalEntity pollingIntervalEntity = pollingIntervalEntityOptional.orElseGet(PollingIntervalEntity::new);
        pollingIntervalEntity.setDeviceId(requestDTO.getDeviceId());
        pollingIntervalEntity.setMgmtIpAddress(requestDTO.getMgmtIpAddress());
        pollingIntervalEntity.setMgmtGatewayIp(requestDTO.getMgmtGatewayIp());
        return pollingIntervalEntity;
    }
}