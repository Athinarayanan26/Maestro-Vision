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
        this.presence = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("presence").toString() : null;
        assert this.presence != null;
        if (this.presence.equals("PRESENT")) {
            this.portModel = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("model").toString() : null;
            this.portSerial = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("serial").toString() : null;
            this.vendor = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("vendor").toString() : null;
            this.formFactor = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("form-factor").toString() : null;
            this.sffModuleType = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("sff-module-type").toString() : null;
            this.rxLos1 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("rx-los1").toString() : null;
            this.rxLos2 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("rx-los2").toString() : null;

            this.rxLos3 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("rx-los3").toString() : null;
            this.rxLos4 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("rx-los4").toString() : null;
            this.rxPower1 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("rx-power1").toString() : null;
            this.rxPower2 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("rx-power2").toString() : null;
            this.rxPower3 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("rx-power3").toString() : null;

            this.rxPower4 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("rx-power4").toString() : null;
            this.txPower1 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("tx-power1").toString() : null;
            this.txPower2 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("tx-power2").toString() : null;
            this.txPower3 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("tx-power3").toString() : null;
            this.txPower4 = systemInfos.has("transceiver") ? systemInfos.getJSONObject("transceiver").getJSONObject("state").get("tx-power4").toString() : null;
        }
    }
}
