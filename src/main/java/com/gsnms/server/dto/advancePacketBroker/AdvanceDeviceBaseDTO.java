package com.gsnms.server.dto.advancePacketBroker;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceDeviceBaseDTO {

    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String id;//only for delete - any config id or interface id

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String group;//only for map group

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String index;//only for delete

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private List<String> stringList; // List of strings

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isClearAll; // true -> clear everything, false/null -> clear specific fields

}
