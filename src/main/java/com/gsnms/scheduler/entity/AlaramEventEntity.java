package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import com.gsnms.scheduler.dto.*;

import java.util.List;
import java.util.Map;

@Document(collection = "alaram-events")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlaramEventEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String name;

    private AlaramDTO captureAlarams;
}
