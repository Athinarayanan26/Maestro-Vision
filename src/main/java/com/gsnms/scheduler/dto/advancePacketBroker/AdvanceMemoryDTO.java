package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceMemoryDTO {


    private String free;
    private String total;
    private String usage;
    private String used;

    private AdvanceSwapDTO swap;


    public static AdvanceMemoryDTO getMemList(JSONObject mem) {
        AdvanceMemoryDTO advanceMemoryDTO = new AdvanceMemoryDTO();
        JSONObject memObj = mem.getJSONObject("swap");
        advanceMemoryDTO.setSwap(AdvanceSwapDTO.getSwapList(memObj));

        advanceMemoryDTO.free = mem.optString("free", "");
        advanceMemoryDTO.total = mem.optString("total", "");
        advanceMemoryDTO.usage = mem.optString("usage", "");
        advanceMemoryDTO.used = mem.optString("used", "");

        return advanceMemoryDTO;
    }
}
