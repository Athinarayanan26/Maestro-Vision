package com.gsnms.server.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("all_events")
@NoArgsConstructor
@AllArgsConstructor
@Data
public class AllEventsEntity {

    @Id
    private String id;

    private String TAGS;

    private String SOURCEIP;

    private String SOURCE;

    private String PROGRAM;

    private String PRIORITY;

    private String MESSAGE;

    private String LEGACY_MSGHDR;

    private String HOST_FROM;

    private String HOST;

    private String FACILITY;

    private String DATE;
}
