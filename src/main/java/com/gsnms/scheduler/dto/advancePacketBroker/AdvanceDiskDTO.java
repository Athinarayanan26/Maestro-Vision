package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceDiskDTO {


     private  Object dev_mmcblk;
    private  Object dev_root;

    private String disk;
    public static AdvanceDiskDTO getDiskList(JSONObject disk) {
        AdvanceDiskDTO advanceDiskDTO = new AdvanceDiskDTO();
        JSONObject diskMmcblkObj = disk.getJSONObject("/dev/mmcblk0p4");
        advanceDiskDTO.setDev_mmcblk(AdvanceDiskDetailsDTO.getDiskMmcblkList(diskMmcblkObj));
        JSONObject diskRootObj = disk.getJSONObject("/dev/root");
        advanceDiskDTO.setDev_root(AdvanceDiskDetailsDTO.getDiskRootList(diskRootObj));

           return advanceDiskDTO;
    }


}
