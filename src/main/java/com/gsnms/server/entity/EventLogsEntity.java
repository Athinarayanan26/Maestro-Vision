package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.Document;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.datatype.jsr310.deser.LocalDateTimeDeserializer;
import com.fasterxml.jackson.datatype.jsr310.ser.LocalDateTimeSerializer;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.http.HttpStatus;

import java.time.LocalDateTime;

@Document(collection = "eventlogs")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class EventLogsEntity {

    @JsonProperty("User")
    private String User;

    @JsonProperty("DeviceId")
    private String deviceId;

    @JsonProperty("EventType")
    private String eventType;

    @JsonProperty("Description")
    private String description;

    @JsonProperty("EventTime")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @JsonSerialize(using = LocalDateTimeSerializer.class)
    @JsonDeserialize(using = LocalDateTimeDeserializer.class)
    private LocalDateTime eventTime;

    @JsonProperty("Payload")
    private String Payload;

    @JsonProperty("Url")
    private String url;

    @JsonProperty("Status")
    private int status;
}
