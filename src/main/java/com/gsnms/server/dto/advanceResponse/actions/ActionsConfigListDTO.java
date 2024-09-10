package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class ActionsConfigListDTO {
    @JsonProperty(value = "Additional Action")
    private Object additional_actions;

    @JsonProperty(value = "Basic Action")
    private Object basis_actions;

    public ActionsConfigListDTO(Map<String, Object> mapServerObj) {
        Map<String, Object> mapAdditionalObj = (Map<String, Object>) mapServerObj.get("additional_actions");
        this.additional_actions = new ActionConfigAdditionalListDTO(mapAdditionalObj);

        Map<String, Object> mapBasisObj = (Map<String, Object>) mapServerObj.get("basis_actions");
        this.basis_actions = new ActionsConfigBasicListDTO(mapBasisObj);

    }

}
