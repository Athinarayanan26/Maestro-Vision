package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemCpuDTO {
    @JsonProperty(value = "0")
    private String _0;

    @JsonProperty(value = "1")
    private String _1;

    @JsonProperty(value = "2")
    private String _2;

    @JsonProperty(value = "3")
    private String _3;

    @JsonProperty(value = "4")
    private String _4;

    @JsonProperty(value = "5")
    private String _5;

    @JsonProperty(value = "6")
    private String _6;

    @JsonProperty(value = "7")
    private String _7;

    @JsonProperty(value = "8")
    private String _8;

    @JsonProperty(value = "9")
    private String _9;

    @JsonProperty(value = "10")
    private String _10;

    @JsonProperty(value = "11")
    private String _11;

    @JsonProperty(value = "12")
    private String _12;

    @JsonProperty(value = "13")
    private String _13;

    @JsonProperty(value = "14")
    private String _14;

    @JsonProperty(value = "15")
    private String _15;

    @JsonProperty(value = "16")
    private String _16;

    @JsonProperty(value = "17")
    private String _17;

    @JsonProperty(value = "18")
    private String _18;

    @JsonProperty(value = "19")
    private String _19;

    @JsonProperty(value = "20")
    private String _20;

    @JsonProperty(value = "21")
    private String _21;

    @JsonProperty(value = "22")
    private String _22;

    @JsonProperty(value = "23")
    private String _23;

    @JsonProperty(value = "Worker Cpu")
    private String worker_cpu;


    public SystemCpuDTO(Map<String, Object> systemMap) {
        this._0 = systemMap.containsKey("0") ? (String) systemMap.get("0") : "";
        this._0 = systemMap.containsKey("0") ? (String) systemMap.get("0") : "";
        this._1 = systemMap.containsKey("1") ? (String) systemMap.get("1") : "";
        this._2 = systemMap.containsKey("2") ? (String) systemMap.get("2") : "";
        this._3 = systemMap.containsKey("3") ? (String) systemMap.get("3") : "";
        this._4 = systemMap.containsKey("4") ? (String) systemMap.get("4") : "";
        this._5 = systemMap.containsKey("5") ? (String) systemMap.get("5") : "";
        this._6 = systemMap.containsKey("6") ? (String) systemMap.get("6") : "";
        this._7 = systemMap.containsKey("7") ? (String) systemMap.get("7") : "";
        this._8 = systemMap.containsKey("8") ? (String) systemMap.get("8") : "";
        this._9 = systemMap.containsKey("9") ? (String) systemMap.get("9") : "";
        this._10 = systemMap.containsKey("10") ? (String) systemMap.get("10") : "";
        this._11 = systemMap.containsKey("11") ? (String) systemMap.get("11") : "";
        this._12 = systemMap.containsKey("12") ? (String) systemMap.get("12") : "";
        this._13 = systemMap.containsKey("13") ? (String) systemMap.get("13") : "";
        this._14 = systemMap.containsKey("14") ? (String) systemMap.get("14") : "";
        this._15 = systemMap.containsKey("15") ? (String) systemMap.get("15") : "";
        this._16 = systemMap.containsKey("16") ? (String) systemMap.get("16") : "";
        this._17 = systemMap.containsKey("17") ? (String) systemMap.get("17") : "";
        this._18 = systemMap.containsKey("18") ? (String) systemMap.get("18") : "";
        this._19 = systemMap.containsKey("19") ? (String) systemMap.get("19") : "";
        this._20 = systemMap.containsKey("20") ? (String) systemMap.get("20") : "";
        this._21 = systemMap.containsKey("21") ? (String) systemMap.get("21") : "";
        this._22 = systemMap.containsKey("22") ? (String) systemMap.get("22") : "";
        this._23 = systemMap.containsKey("23") ? (String) systemMap.get("23") : "";
        this.worker_cpu = systemMap.containsKey("worker_cpu") ? (String) systemMap.get("worker_cpu") : "";
    }

    public static SystemCpuDTO getCpu(Map<String, Object> systemMap) {
        return new SystemCpuDTO(systemMap);
    }
}
