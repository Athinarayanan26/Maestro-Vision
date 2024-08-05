package com.gsnms.scheduler.dto.advancePacketBroker;

import com.gsnms.scheduler.service.connection.DeviceGetCallConnection;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor


public class SflowStatDTO {

    private SflowStatListDTO C1;
    private SflowStatListDTO C2;

    private List<SflowStatListDTO> C;

    private SflowStatListDTO X1;



    public SflowStatDTO(JSONObject jsonObject) {

        JSONObject c1Obj = jsonObject.getJSONObject("C1"); //key also dynamic....
        this.C1 = SflowStatListDTO.getStatCList(c1Obj);

        JSONObject c2Obj = jsonObject.getJSONObject("C2");
        this.C2 = SflowStatListDTO.getStatCList(c2Obj);

        C.add(C1);
        C.add(C2);

        JSONObject x1Obj = jsonObject.getJSONObject("X1");
        this.X1 = SflowStatListDTO.getStatCList(x1Obj);




    }


    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optString)
                .collect(Collectors.toList()) : null;
    }
}
