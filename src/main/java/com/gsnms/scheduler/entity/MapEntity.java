package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.scheduler.dto.RuleResponseDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.List;

@Document(collection = "map")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class MapEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String mapId;

    private String from;

    private String to;

    private String pushVlan;

    private String description;

    private Boolean isCLI;

    private List<RuleResponseDTO> ruleList;
}
