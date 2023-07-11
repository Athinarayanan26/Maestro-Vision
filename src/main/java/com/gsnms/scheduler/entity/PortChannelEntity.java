package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.scheduler.dto.PortChannelDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.List;

@Document(collection = "port_channel")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class PortChannelEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String ethernet;

    private String deviceId;

    private String portId;

    private List<PortChannelDTO> portChannelDTOList;
}
