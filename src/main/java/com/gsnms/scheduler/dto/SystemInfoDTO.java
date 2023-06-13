package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemInfoDTO {


    @JsonProperty("name")
    private String name;

    @JsonProperty("type")
    private String type;

    @JsonProperty("description")
    private String description;

    @JsonProperty("status")
    private String status;

    @JsonProperty("temperature")
    private Long temperature;

    @JsonProperty("warning")
    private Long warning;

    @JsonProperty("error")
    private Long error;

    @JsonProperty("shutdown")
    private Long shutdown;


    @JsonProperty("rpm")
    private Long rpm;

    @JsonProperty("status")
    private String fanStatus;


    @JsonProperty("percentage")
    private Long percentage;

    @JsonProperty("direction")
    private String direction;

    @JsonProperty("fan-state")
    private String fanState;


    @JsonProperty("psu-state")
    private String psuState;

    @JsonProperty("status")
    private String psuStatus;

    //@JsonProperty("model")
    private String model;

    @JsonProperty("serial")
    private String serial;

    @JsonProperty("input-voltage")
    private Long inputVoltage;

    @JsonProperty("output-voltage")
    private Long outputVoltage;

    @JsonProperty("input-current")
    private Long inputCurrent;

    @JsonProperty("output-current")
    private Long outputCurrent;

    @JsonProperty("input-power")
    private Long inputPower;

    @JsonProperty("output-power")
    private Long outputPower;


    @JsonProperty("status")
    private String piuStatus;

    @JsonProperty("piu-type")
    private String piuType;

    @JsonProperty("cfp2-presence")
    private String cfp2Presence;


    @JsonProperty("presence")
    private String presence;

    //@JsonProperty("model")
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



    @JsonProperty("product-name")
    private String productName;

    @JsonProperty("part-number")
    private String partNumber;

    @JsonProperty("serial-number")
    private String serialNumber;

    @JsonProperty("mac")
    private String mac;

    @JsonProperty("manufacture-date")
    private String manufactureDate;

    @JsonProperty("label-revision")
    private String labelRevision;

    @JsonProperty("platform-name")
    private String platformName;

    @JsonProperty("onie-version")
    private String onieVersion;

    @JsonProperty("mac-range")
    private String macRange;

    @JsonProperty("manufacturer")
    private String manufacturer;

    @JsonProperty("country-code")
    private String countryCode;

    @JsonProperty("vendor")
    private String sysVendor;

    @JsonProperty("diag-version")
    private String diagVersion;

    public SystemInfoDTO(JSONObject systemInfos, String value) {
        if (value.equals("THERMAL")) {
            this.name = systemInfos.get("name").toString();
            this.type = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("type").toString() : null;
            this.description = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("description").toString() : null;
            this.status = systemInfos.has("thermal") ? systemInfos.getJSONObject("thermal").getJSONObject("state").get("status").toString() : null;
            this.temperature = systemInfos.has("thermal") ? Long.valueOf(systemInfos.getJSONObject("thermal").getJSONObject("state").get("temperature").toString()) : null;
            this.warning = systemInfos.has("thermal") ? Long.valueOf(systemInfos.getJSONObject("thermal").getJSONObject("state").getJSONObject("thresholds").get("warning").toString()) : null;
            this.error = systemInfos.has("thermal") ? Long.valueOf(systemInfos.getJSONObject("thermal").getJSONObject("state").getJSONObject("thresholds").get("error").toString()) : null;
            this.shutdown = systemInfos.has("thermal") ? Long.valueOf(systemInfos.getJSONObject("thermal").getJSONObject("state").getJSONObject("thresholds").get("shutdown").toString()) : null;
        } else if (value.equals("FAN")) {
            this.name = systemInfos.get("name").toString();
            this.type = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("type").toString() : null;
            this.description = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("description").toString() : null;
            this.rpm = systemInfos.has("fan") ? Long.valueOf(systemInfos.getJSONObject("fan").getJSONObject("state").get("rpm").toString()) : null;
            this.percentage = systemInfos.has("fan") ? Long.valueOf(systemInfos.getJSONObject("fan").getJSONObject("state").get("percentage").toString()) : null;
            this.fanState = systemInfos.has("fan") ? systemInfos.getJSONObject("fan").getJSONObject("state").get("fan-state").toString() : null;
            this.direction = systemInfos.has("fan") ? systemInfos.getJSONObject("fan").getJSONObject("state").get("direction").toString() : null;
            this.fanStatus = systemInfos.has("fan") ? systemInfos.getJSONObject("fan").getJSONObject("state").get("status").toString() : null;
        } else if (value.equals("PSU")) {
            this.name = systemInfos.get("name").toString();
            this.type = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("type").toString() : null;
            this.description = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("description").toString() : null;
            this.psuState = systemInfos.has("psu") ? systemInfos.getJSONObject("psu").getJSONObject("state").get("psu-state").toString() : null;
            this.psuStatus = systemInfos.has("psu") ? systemInfos.getJSONObject("psu").getJSONObject("state").get("status").toString() : null;
            this.model = systemInfos.has("psu") ? systemInfos.getJSONObject("psu").getJSONObject("state").get("model").toString() : null;
            this.serial = systemInfos.has("psu") ? systemInfos.getJSONObject("psu").getJSONObject("state").get("serial").toString() : null;
            this.inputVoltage = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("input-voltage").toString()) : null;
            this.outputVoltage = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("output-voltage").toString()) : null;
            this.inputCurrent = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("input-current").toString()) : null;
            this.outputCurrent = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("output-current").toString()) : null;
            this.inputPower = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("input-power").toString()) : null;
            this.outputPower = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("output-power").toString()) : null;
        } else if (value.equals("piu")) {
            this.name = systemInfos.get("name").toString();
            this.type = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("type").toString() : null;
            this.piuStatus = systemInfos.has("piu") ? systemInfos.getJSONObject("piu").getJSONObject("state").get("status").toString() : null;
            this.piuType = systemInfos.has("piu") ? systemInfos.getJSONObject("piu").getJSONObject("state").get("piu-type").toString() : null;
            this.cfp2Presence = systemInfos.has("piu") ? systemInfos.getJSONObject("piu").getJSONObject("state").get("cfp2-presence").toString() : null;
        } else if (value.equals("port")) {
            this.name = systemInfos.get("name").toString();
            this.type = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("type").toString() : null;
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
            }}
            else if (value.equals("sys")) {
            this.name = systemInfos.get("name").toString();
            this.type = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("type").toString() : null;
            this.productName =  systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("product-name");
            this.sysVendor= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("vendor");
            this.partNumber= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("part-number");
            this.serialNumber= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("serial-number");
            this.mac= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("mac");
            this.manufactureDate= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("manufacture-date");
            this.labelRevision= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("label-revision");
            this.platformName= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("platform-name");
            this.onieVersion= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("onie-version");
            this.macRange= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("mac-range");
            this.manufacturer= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("manufacturer");
            this.countryCode= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("country-code");
            this.diagVersion= systemInfos.getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info").getString("diag-version");

        }
    }
}
