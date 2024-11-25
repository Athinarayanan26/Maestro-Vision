package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class IngressTcpEncapConfigDTO {
    @JsonProperty(value = "Listen Port")
    private Integer listen_port;
    @JsonProperty(value = "Passthrough Intf")
    private String passthrough_intf;
    @JsonProperty(value = "Passthrough Server Id")
    private Object passthrough_server_id;

    @JsonProperty(value = "Server On")
    private Object server_on;

    public IngressTcpEncapConfigDTO() {}

  //  @JsonCreator
    public IngressTcpEncapConfigDTO(Map<String, Object> dynamicValue) {
        this.listen_port = Integer.valueOf(String.valueOf(getStringFromMap(dynamicValue, "listen_port")));
        this.passthrough_intf = getStringFromMap(dynamicValue, "passthrough_intf");
        this.passthrough_server_id = getStringFromMap(dynamicValue, "passthrough_server_id");
        this.server_on = getStringFromMap(dynamicValue, "server_on");
    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesValue) {
        System.out.println("dto dynamic"+dynamicAttributesValue);
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesValue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value: " + key + ", " + value);

            // Update the resultMap based on keys
            if (key.equals("Listen Port")) {
                System.out.println("Updating listen_port");
                resultMap.put("listen_port", value);
            } else if (key.equals("Passthrough Intf")) {
                System.out.println("Updating passthrough_intf");
                resultMap.put("passthrough_intf", value);
            } else if (key.equals("Passthrough Server Id")) {
                System.out.println("Updating passthrough_server_id");
                resultMap.put("passthrough_server_id", value);
            } else if (key.equals("Server On")) {
                System.out.println("Updating server_on");
                resultMap.put("server_on", value);
            }
        }
        return resultMap;
    }

    // New put method
    public void put(Map<String, Object> nestedAttributes) {
        for (Map.Entry<String, Object> entry : nestedAttributes.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            // Update the DTO's properties based on the keys
            switch (key) {
                case "Listen Port":
                    this.listen_port = Integer.valueOf(String.valueOf(Integer.valueOf(String.valueOf(value))));
                    break;
                case "Passthrough Intf":
                    this.passthrough_intf = String.valueOf(value);
                    break;
                case "Passthrough Server Id":
                    this.passthrough_server_id = Integer.valueOf(String.valueOf(Integer.valueOf(String.valueOf(value))));
                    break;
                case "Server On":
                    this.server_on = String.valueOf(value);
                    break;
                default:
                    System.out.println("Unknown key: " + key);
            }
        }
    }

    public Object toPutMap() {
        Map<String, Object> map = new HashMap<>();

        System.out.println("mapping in reass"+this.listen_port);



        if (this.listen_port != null) {
        //    map.put("Listen Port", this.listen_port);
            map.put("listen_port", this.listen_port);
            System.out.println("porting"+this.listen_port);
        }

       // if (this.passthrough_intf != null) {
          //  map.put("Passthrough Intf", this.passthrough_intf);
            map.put("passthrough_intf", this.passthrough_intf);
        //}

        if (this.passthrough_server_id != null) {
         //   map.put("Passthrough Server Id", this.passthrough_server_id);
            map.put("passthrough_server_id", this.passthrough_server_id);
        }

        if (this.server_on != null) {
            // map.put("Server On", this.server_on);

            map.put("server_on", this.server_on);
        }

        System.out.println("map in tcp"+map);

        return map;

    }
}
