package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AddressFamilyDistanceDTO {

    private String ebgp;

    private String ibgp;

    private String local;
}
