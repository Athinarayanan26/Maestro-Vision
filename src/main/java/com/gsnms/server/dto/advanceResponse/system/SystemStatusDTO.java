package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceStatListDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemStatusDTO {
    @JsonProperty(value = "Display Type")
    private String display_type;

    @JsonProperty(value = "Disk")
    private SystemDiskDTO disk;

    @JsonProperty(value = "Memory")
    private SystemMemDTO mem;

    @JsonProperty(value = "CPU")
    private SystemCpuDTO cpu;

    @JsonProperty(value = "Timestamp")
    private Instant timestamp;

    public SystemStatusDTO(Map<String, Object> systemMap) {

        if (systemMap != null) {
            Map<String, Object> sysCpuObj = (Map<String, Object>) systemMap.get("cpu");
            //this.cpu = SystemCpuDTO.getCpu(sysCpuObj);
            this.cpu = new SystemCpuDTO(sysCpuObj != null ? sysCpuObj : new HashMap<>());

            Map<String, Object> sysDiskObj = (Map<String, Object>) systemMap.get("disk");
            this.disk = new SystemDiskDTO(sysDiskObj != null ? sysDiskObj : new HashMap<>());

            Map<String, Object> sysMemObj = (Map<String, Object>) systemMap.get("mem");
            this.mem = new SystemMemDTO(sysMemObj != null ? sysMemObj : new HashMap<>());


            this.display_type = systemMap.containsKey("display_type") ? (String) systemMap.get("display_type") : "";

        }
    }

    public SystemStatusDTO(Map<String, Object> systemMap,Instant timestamp) {
        System.out.println("time stamp dto==="+timestamp);
        Map<String, Object> sysCpuObj = (Map<String, Object>) systemMap.get("cpu");
        this.cpu = SystemCpuDTO.getCpu(sysCpuObj);

        Map<String, Object> sysDiskObj = (Map<String, Object>) systemMap.get("disk");
        this.disk = SystemDiskDTO.getDisk(sysDiskObj);

        Map<String, Object> sysMemObj = (Map<String, Object>) systemMap.get("mem");
        this.mem = SystemMemDTO.getMem(sysMemObj);

        this.display_type = systemMap.containsKey("display_type") ? (String) systemMap.get("display_type") : "";

        this.timestamp = timestamp;


    }
}
