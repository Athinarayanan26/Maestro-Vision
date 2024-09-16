package com.gsnms.server.dto.advanceResponse.memcheck;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MemCheckDTO {
    @JsonProperty(value = "Pre Tasks")
    private Object pre_tasks;
    public MemCheckDTO(String stringObjectMap) {

        this.pre_tasks =  stringObjectMap.contains("pre_tasks")? getPre_tasks(): "0";

//        this.pre_tasks = stringObjectMap.getOrDefault("pre_tasks", "0");
    }
}
