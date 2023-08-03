package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AddressFamilyDTO {

    private String afi;

    private String safi;

    private List<String> aggregateAddressList;

    private List<String> routeRedistributeList;

    private List<AddressFamilyDistanceDTO> distance;

    private List<String> maximumPath;
}
