package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemDiskDTO {
    @JsonProperty(value = "Dev/mmcblk0p4")
    private SystemDiskListDTO mmcblk;

    @JsonProperty(value = "Dev/Root")
    private SystemDiskListDTO root;


    public SystemDiskDTO(Map<String, Object> sysDiskObj) {
        Map<String, Object> sysMmcObj = (Map<String, Object>) sysDiskObj.get("/dev/mmcblk0p4");
        this.mmcblk = SystemDiskListDTO.getDev(sysMmcObj);
        Map<String, Object> sysRootObj = (Map<String, Object>) sysDiskObj.get("/dev/root");
        this.root = SystemDiskListDTO.getDev(sysRootObj);

    }

    public static SystemDiskDTO getDisk(Map<String, Object> sysDiskObj) {
        return new SystemDiskDTO(sysDiskObj);
    }
}
