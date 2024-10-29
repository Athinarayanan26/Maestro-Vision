package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
public class TcpEncapStatServersDTO {

    @JsonProperty("Id")
    private Map<String, List<TcpEncapStatServersListDTO>> id = new HashMap<>();

    public TcpEncapStatServersDTO(Map<String, Object> tcpencapstatMap) {
        System.out.println("Incoming Map: " + tcpencapstatMap);
        this.id = new HashMap<>();

        for (Map.Entry<String, Object> entry : tcpencapstatMap.entrySet()) {
            System.out.println("Processing entry - Key: " + entry.getKey() + ", Value: " + entry.getValue());

            if (entry.getValue() instanceof List) {
                List<TcpEncapStatServersListDTO> list = convertToDTOList((List<?>) entry.getValue());
                this.id.put(entry.getKey(), list);
            } else if (entry.getValue() instanceof Map) {
                // Handle a single map entry and convert it to a list
                List<TcpEncapStatServersListDTO> list = new ArrayList<>();
                list.add(new TcpEncapStatServersListDTO((Map<String, Object>) entry.getValue()));
                this.id.put(entry.getKey(), list);
            } else {
                System.err.println("Unexpected value type for key '" + entry.getKey() + "'. Expected List or Map, but found: " + (entry.getValue() != null ? entry.getValue().getClass().getName() : "null"));
            }
        }

        // Debug statement to check the populated id map
        System.out.println("Populated Id Map: " + this.id);
    }

    // Converts a list of items to a list of TcpEncapStatServersListDTO if items are maps
    private List<TcpEncapStatServersListDTO> convertToDTOList(List<?> items) {
        List<TcpEncapStatServersListDTO> list = new ArrayList<>();
        for (Object item : items) {
            if (item instanceof Map) {
                System.out.println("Converting item to TcpEncapStatServersListDTO: " + item);
                TcpEncapStatServersListDTO dto = new TcpEncapStatServersListDTO((Map<String, Object>) item);
                if (!list.contains(dto)) {  // Check for duplicates
                    list.add(dto);
                } else {
                    System.err.println("Duplicate entry detected: " + dto);
                }
            } else {
                System.err.println("Unexpected list item type. Expected Map, but found: " + (item != null ? item.getClass().getName() : "null"));
            }
        }
        return list;
    }
}












