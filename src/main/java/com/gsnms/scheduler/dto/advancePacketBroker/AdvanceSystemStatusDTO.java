package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.gsnms.scheduler.dto.SonicFanDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceSystemStatusDTO {


    private AdvanceCpuDTO cpu;

    private AdvanceDiskDTO disk;

    private AdvanceMemoryDTO mem;

   private String display_type;


    public AdvanceSystemStatusDTO(JSONObject systemStatusObj) {

        this.display_type = systemStatusObj.optString("display_type", "");

            JSONObject cpuObj = systemStatusObj.getJSONObject("cpu");
                this.cpu = AdvanceCpuDTO.getCpu(cpuObj);

        JSONObject diskObj = systemStatusObj.getJSONObject("disk");
        this.disk = AdvanceDiskDTO.getDiskList(diskObj);

        JSONObject memObj = systemStatusObj.getJSONObject("mem");
        this.mem = AdvanceMemoryDTO.getMemList(memObj);


    }

}
