package com.gsnms.server.dto;

import com.arangodb.springframework.annotation.ArangoId;
import com.gsnms.server.entity.DevicesEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceListResponseDTO {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String previousOsVersion;

    private String osVersion;

    private String username;

    private String status;

    private SystemInfoDTO systemInfo;

    private String pingDelay;

    private MemoryResponseDTO memoryInfo;

    private CPUResponseDTO cpuInfo;

    public DeviceListResponseDTO(DevicesEntity devicesEntity) {
        this.id = devicesEntity.getId();
        this.arangoId = devicesEntity.getArangoId();
        this.deviceId = devicesEntity.getDeviceId();
        this.previousOsVersion = devicesEntity.getPreviousOsVersion();
        this.osVersion = devicesEntity.getOsVersion();
        this.username = devicesEntity.getUsername();
        this.status = devicesEntity.getStatus();
        this.pingDelay = devicesEntity.getPingTime();
        if (devicesEntity.getSystemInfo() != null) {
        JSONObject sysInfoObj = org.json.XML.toJSONObject(devicesEntity.getSystemInfo());
        if (sysInfoObj.has("rpc-reply") && !sysInfoObj.has("error")) {
            JSONArray sysInfoArray = sysInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").getJSONArray("component");
            for (int i = 0; i < sysInfoArray.length(); i++) {
                if (sysInfoArray.getJSONObject(i).getString("name").equalsIgnoreCase("SYS")) {
                    this.systemInfo = new SystemInfoDTO(sysInfoArray.getJSONObject(i).getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info"));
                }
            }
        }
        }
    }

    public DeviceListResponseDTO(DevicesEntity devicesEntity, MemoryResponseDTO memoryInfo, CPUResponseDTO cpuInfo) {
        this.id = devicesEntity.getId();
        this.arangoId = devicesEntity.getArangoId();
        this.deviceId = devicesEntity.getDeviceId();
        this.previousOsVersion = devicesEntity.getPreviousOsVersion();
        this.osVersion = devicesEntity.getOsVersion();
        this.username = devicesEntity.getUsername();
        this.status = devicesEntity.getStatus();
        this.pingDelay = devicesEntity.getPingTime();
        this.memoryInfo = memoryInfo;
        this.cpuInfo = cpuInfo;
        if (devicesEntity.getSystemInfo() != null) {
            JSONObject sysInfoObj = org.json.XML.toJSONObject(devicesEntity.getSystemInfo());
            if (sysInfoObj.has("rpc-reply") && !sysInfoObj.has("error")) {
                JSONArray sysInfoArray = sysInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").getJSONArray("component");
                for (int i = 0; i < sysInfoArray.length(); i++) {
                    if (sysInfoArray.getJSONObject(i).getString("name").equalsIgnoreCase("SYS")) {
                        this.systemInfo = new SystemInfoDTO(sysInfoArray.getJSONObject(i).getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info"));
                    }
                }
            }
        }
    }
}
