package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

import java.util.List;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceSwapDTO {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String free;
    private String total;
    private String usage;
    private String used;

    public static AdvanceSwapDTO getSwapList(JSONObject mem) {
        AdvanceSwapDTO advanceSwapDTO = new AdvanceSwapDTO();

        advanceSwapDTO.free = mem.optString("free", "");
        advanceSwapDTO.total = mem.optString("total", "");
        advanceSwapDTO.usage = mem.optString("usage", "");
        advanceSwapDTO.used = mem.optString("used", "");

        return advanceSwapDTO;
    }
}
