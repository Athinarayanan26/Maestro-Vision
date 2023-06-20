package com.gsnms.scheduler.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicSystemInfoDTO {

    private CPUResponseDTO cpu_info;

    private MemoryResponseDTO memory_info;
}
