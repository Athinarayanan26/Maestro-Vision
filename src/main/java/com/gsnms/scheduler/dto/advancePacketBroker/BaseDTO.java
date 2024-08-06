package com.gsnms.scheduler.dto.advancePacketBroker;

import org.json.JSONArray;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

public class BaseDTO {
    // Method to convert JSONArray to List<String>
    protected List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optString)
                .collect(Collectors.toList()) : null;
    }
}
