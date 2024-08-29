package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PaginationDTO {

    private Integer pageNo;

    private Integer pageSize;

    private String sortBy;

    private String sortOrder;

    private String deviceId;

    private String mapId;

    private String searchBy;
}
