package com.gsnms.server.dto.advanceResponse;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GreConfigDTO {
<<<<<<< Updated upstream

=======
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
>>>>>>> Stashed changes
    @JsonProperty(value = "Gre Ppp Eth Enable")
    private Object gre_ppp_eth_enable;

    public GreConfigDTO(Map<String, Object> stringObjectMap) {
        this.gre_ppp_eth_enable = stringObjectMap.getOrDefault("gre_ppp_eth_enable", "0");

    }
}
