package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TransceiverStateDTO {

    @JsonProperty("presence")
    private String presence;

    @JsonProperty("model")
    private String portModel;

    @JsonProperty("serial")
    private String portSerial;

    @JsonProperty("vendor")
    private String vendor;

    @JsonProperty("form-factor")
    private String formFactor;

    @JsonProperty("sff-module-type")
    private String sffModuleType;

    @JsonProperty("rx-los1")
    private String rxLos1;

    @JsonProperty("rx-los2")
    private String rxLos2;

    @JsonProperty("rx-los3")
    private String rxLos3;

    @JsonProperty("rx-los4")
    private String rxLos4;

    @JsonProperty("rx-power1")
    private String rxPower1;

    @JsonProperty("rx-power2")
    private String rxPower2;

    @JsonProperty("rx-power3")
    private String rxPower3;

    @JsonProperty("rx-power4")
    private String rxPower4;

    @JsonProperty("tx-power1")
    private String txPower1;

    @JsonProperty("tx-power2")
    private String txPower2;

    @JsonProperty("tx-power3")
    private String txPower3;

    @JsonProperty("tx-power4")
    private String txPower4;

    public TransceiverStateDTO(JSONObject systemInfos) {
        this.presence = systemInfos.getJSONObject("transceiver").getJSONObject("state").get("presence").toString();
        assert this.presence != null;
        if (this.presence.equals("PRESENT")) {
            if(systemInfos.has("transceiver")) {
                JSONObject object = systemInfos.getJSONObject("transceiver").getJSONObject("state");
                this.portModel = object.get("model").toString();
                this.portSerial = object.get("serial").toString();
                this.vendor = object.get("vendor").toString();
                this.formFactor = object.get("form-factor").toString();
                this.sffModuleType = object.get("sff-module-type").toString();
                this.rxLos1 = object.get("rx-los1").toString();
                this.rxLos2 = object.get("rx-los2").toString();
                this.rxLos3 = object.get("rx-los3").toString();
                this.rxLos4 = object.get("rx-los4").toString();
                this.rxPower1 = object.get("rx-power1").toString();
                this.rxPower2 = object.get("rx-power2").toString();
                this.rxPower3 = object.get("rx-power3").toString();
                this.rxPower4 = object.get("rx-power4").toString();
                this.txPower1 = object.get("tx-power1").toString();
                this.txPower2 = object.get("tx-power2").toString();
                this.txPower3 = object.get("tx-power3").toString();
                this.txPower4 = object.get("tx-power4").toString();
            }
        }
    }
}
