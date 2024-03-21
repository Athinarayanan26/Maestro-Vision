package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.RouteRequestDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "route")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class RouteEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String routeIpAddress;

    public static RouteEntity getRouteObject(Optional<RouteEntity> routeEntityEntityOptional, RouteRequestDTO requestDTO) {
        RouteEntity routeEntity = routeEntityEntityOptional.orElseGet(RouteEntity::new);
        routeEntity.setDeviceId(requestDTO.getDeviceId());
        routeEntity.setRouteIpAddress(requestDTO.getRouteIpAddress());
        return routeEntity;
    }
}