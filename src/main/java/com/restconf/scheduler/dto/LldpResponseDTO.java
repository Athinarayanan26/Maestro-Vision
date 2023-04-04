package com.restconf.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LldpResponseDTO {

    private LldpObjectDTO lldp;
}
