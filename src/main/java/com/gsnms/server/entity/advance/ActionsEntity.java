package com.gsnms.server.entity.advance;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "actions")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class ActionsEntity {
    @Id
    private Long id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private Object config;
}
