package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceDiskDetailsDTO {


    private String free;
    private String total;
    private String usage;
    private String used;

    public static AdvanceDiskDetailsDTO getDiskMmcblkList(JSONObject devMmcblk) {
        AdvanceDiskDetailsDTO advanceDiskDetailsDTO = new AdvanceDiskDetailsDTO();
//        JSONObject memObj = new JSONObject(devMmcblk);


        advanceDiskDetailsDTO.free = devMmcblk.optString("free", "");
        advanceDiskDetailsDTO.total = devMmcblk.optString("total", "");
        advanceDiskDetailsDTO.usage = devMmcblk.optString("usage", "");
        advanceDiskDetailsDTO.used = devMmcblk.optString("used", "");


//        advanceDiskDetailsDTO.setFree(memObj.has("free") ? memObj.getString("free") : "");
//        advanceDiskDetailsDTO.setTotal(memObj.has("total") ? memObj.getString("total") : "");
//        advanceDiskDetailsDTO.setUsage(memObj.has("usage") ? memObj.getString("usage") : "");
//        advanceDiskDetailsDTO.setUsed(memObj.has("used") ? memObj.getString("used") : "");

        return advanceDiskDetailsDTO;

    }
    public static AdvanceDiskDetailsDTO getDiskRootList(JSONObject devRoot) {
        AdvanceDiskDetailsDTO advanceDiskDetailsDTO = new AdvanceDiskDetailsDTO();
       // JSONObject memObj = new JSONObject(devRoot);

        advanceDiskDetailsDTO.free = devRoot.optString("free", "");
        advanceDiskDetailsDTO.total = devRoot.optString("total", "");
        advanceDiskDetailsDTO.usage = devRoot.optString("usage", "");
        advanceDiskDetailsDTO.used = devRoot.optString("used", "");

        return advanceDiskDetailsDTO;

    }


}
