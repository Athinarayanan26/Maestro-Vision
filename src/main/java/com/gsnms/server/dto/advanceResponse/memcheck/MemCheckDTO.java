//package com.gsnms.server.dto.advanceResponse.memcheck;
//
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.utils.AdvanceCommonUtils;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//public class MemCheckDTO {
//    @JsonProperty(value = "Pre Tasks")
//    private Object pre_tasks;
//    public MemCheckDTO(String stringObjectMap) {
//
//        this.pre_tasks =  stringObjectMap.contains("pre_tasks")? getPre_tasks(): "0";
//
////        this.pre_tasks = stringObjectMap.getOrDefault("pre_tasks", "0");
//    }
//}




package com.gsnms.server.dto.advanceResponse.memcheck;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MemCheckDTO {

    @JsonProperty(value = "Pre Tasks")
    private Object pre_tasks;

    // Constructor to initialize pre_tasks from a Map
    public MemCheckDTO(Map<String, Object> stringObjectMap) {
        // Fetch pre_tasks from the map or default to "0" if it's not found
        this.pre_tasks = stringObjectMap.getOrDefault("pre_tasks", "0");
    }
}

