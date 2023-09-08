package com.gsnms.server.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Document("all_events")
@NoArgsConstructor
@AllArgsConstructor
@Data
public class AllEventsEntity {

    @Id
    private String id;

    @Field("TAGS")
    private String tags;

    @Field("SOURCEIP")
    private String sourceIp;

    @Field("SOURCE")
    private String source;

    @Field("PROGRAM")
    private String program;

    @Field("PRIORITY")
    private String priority;

    @Field("MESSAGE")
    private String message;

    @Field("LEGACY_MSGHDR")
    private String legacyMsgHdr;

    @Field("HOST_FROM")
    private String hostFrom;

    @Field("HOST")
    private String host;

    @Field("FACILITY")
    private String facility;

    @Field("DATE")
    private String date;
}
