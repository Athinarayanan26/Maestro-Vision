package com.gsnms.server.utils;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;

import java.io.IOException;
public class StringOrBooleanDeserializer extends JsonDeserializer<String> {
    public String deserialize(JsonParser p, DeserializationContext ctxt) throws IOException, JsonProcessingException {
        if (p.getCurrentToken().isNumeric()) {
            return String.valueOf(p.getIntValue());  // Convert numbers to string
        }
        return p.getText();  // Default to returning the text value
    }
}
