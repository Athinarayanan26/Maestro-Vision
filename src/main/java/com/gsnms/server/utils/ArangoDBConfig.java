package com.gsnms.server.utils;

import com.arangodb.ArangoDB;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ArangoDBConfig {

    @Value("${spring.data.arangodb.host}")
    private String arangoHost;

    @Value("${spring.data.arangodb.port}")
    private int arangoPort;

    @Value("${spring.data.arangodb.user}")
    private String arangoUser;

    @Value("${spring.data.arangodb.password}")
    private String arangoPassword;

    @Bean
    public ArangoDB arangoDB() {
        return new ArangoDB.Builder()
                .host(arangoHost, arangoPort)
                .user(arangoUser)
                .password(arangoPassword)
                .build();
    }

}

