package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class TcpEncapStatStreamsDTO {

    @JsonProperty(value = "Streams") // This will be the key in your JSON response
    private Map<String, TcpEncapStatStreamListDTO> streams = new HashMap<>(); // Using a Map instead of a List

    // Constructor that takes a Map and populates the streams map
    public TcpEncapStatStreamsDTO(Map<String, Object> mapIntfObj) {
        for (Map.Entry<String, Object> entry : mapIntfObj.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            if (value instanceof Map) { // Ensure the value is a Map
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
                    TcpEncapStatStreamListDTO streamDTO = new TcpEncapStatStreamListDTO(dynamicValue);
                    this.streams.put(key, streamDTO); // Use the key to put the stream DTO in the map
                } catch (ClassCastException e) {
                    // Handle the exception or log it if the cast fails
                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
                }
            } else {
                // Log or handle the case where value is not a Map
                System.err.println("Unexpected value type for key: " + key);
            }
        }
    }

    public Map<String, TcpEncapStatStreamListDTO> getStreams() {
        return streams;
    }
}



