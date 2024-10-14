package com.gsnms.server.dto.advancePacketBroker;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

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

}
