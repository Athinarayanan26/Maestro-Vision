package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

import java.util.Map;

@Getter
@Setter
public class InterfaceModuleInfoDTO {

    @JsonProperty(value = "Identifier")
    private String identifier;

    @JsonProperty(value = "Temperature")
    private Double temperature;

    @JsonProperty(value = "Tx Power1")
    private Double txPower1;

    @JsonProperty(value = "Tx Power2")
    private Double txPower2;

    @JsonProperty(value = "Tx Power3")
    private Double txPower3;

    @JsonProperty(value = "Tx Power4")
    private Double txPower4;

    @JsonProperty(value = "Rx Power1")
    private Double rxPower1;

    @JsonProperty(value = "Rx Power2")
    private Double rxPower2;

    @JsonProperty(value = "Rx Power3")
    private Double rxPower3;

    @JsonProperty(value = "Rx Power4")
    private Double rxPower4;

    @JsonProperty(value = "Vendor SN")
    private String vendorSN;

    @JsonProperty(value = "Vendor Name")
    private String vendorName;

    @JsonProperty(value = "Vendor Rev")
    private String vendorRev;

    @JsonProperty(value = "Date Code")
    private String dateCode;

    @JsonProperty(value = "Bit Rate")
    private Integer bitRate;



    public InterfaceModuleInfoDTO(Map<String, Object> dynamicValue) {
        if (dynamicValue != null) {
            this.identifier = (String) dynamicValue.getOrDefault("identifier", "");
            this.temperature = parseDouble(dynamicValue.get("temperature"),0.0);
            this.txPower1 = parseDouble(dynamicValue.get("txPower1"),0.0);
            this.txPower2 = parseDouble(dynamicValue.get("txPower2"), 0.0);
            this.txPower3 = parseDouble(dynamicValue.get("txPower3"), 0.0);
            this.txPower4 = parseDouble(dynamicValue.get("txPower4"), 0.0);

            this.rxPower1 = parseDouble(dynamicValue.get("rxPower1"), 0.0);
            this.rxPower2 = parseDouble(dynamicValue.get("rxPower2"), 0.0);
            this.rxPower3 = parseDouble(dynamicValue.get("rxPower3"), 0.0);
            this.rxPower4 = parseDouble(dynamicValue.get("rxPower4"), 0.0);
            this.vendorSN = (String) dynamicValue.getOrDefault("vendorSN", "");
            this.vendorName = (String) dynamicValue.getOrDefault("vendorName", "");
            this.vendorRev = (String) dynamicValue.getOrDefault("vendorRev", "");
            this.dateCode = (String) dynamicValue.getOrDefault("dateCode", "");
            this.bitRate = parseInt(dynamicValue.get("bitRate"), 0);
        }
    }

    private Double parseDouble(Object value, Double defaultValue) {
        if (value instanceof Number) {
            return ((Number) value).doubleValue();
        }
        return defaultValue;
    }

    private Integer parseInt(Object value, Integer defaultValue) {
        if (value instanceof Number) {
            return ((Number) value).intValue();
        }
        return defaultValue;
    }
}
