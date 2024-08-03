package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceCpuDTO {

    private String _0;
    private String _1;
    private String _10;
    private String _11;
    private String _12;
    private String _13;
    private String _14;
    private String _15;
    private String _16;
    private String _17;
    private String _18;
    private String _19;
    private String _2;
    private String _20;
    private String _21;
    private String _22;
    private String _23;
    private String _3;
    private String _4;
    private String _5;
    private String _6;
    private String _7;
    private String _8;
    private String _9;
    private String worker_cpu;

    public AdvanceCpuDTO(JSONObject cpuObj) {
        this._0 = cpuObj.optString("0", "");
        this._1 = cpuObj.optString("1", "");
        this._2 = cpuObj.optString("2", "");
        this._3 = cpuObj.optString("3", "");
        this._4 = cpuObj.optString("4", "");
        this._5 = cpuObj.optString("5", "");
        this._6 = cpuObj.optString("6", "");
        this._7 = cpuObj.optString("7", "");
        this._8 = cpuObj.optString("8", "");
        this._9 = cpuObj.optString("9", "");
        this._10 = cpuObj.optString("10", "");
        this._11 = cpuObj.optString("11", "");
        this._12 = cpuObj.optString("12", "");
        this._13 = cpuObj.optString("13", "");
        this._14 = cpuObj.optString("14", "");
        this._15 = cpuObj.optString("15", "");
        this._16 = cpuObj.optString("16", "");
        this._17 = cpuObj.optString("17", "");
        this._18 = cpuObj.optString("18", "");
        this._19 = cpuObj.optString("19", "");
        this._20 = cpuObj.optString("20", "");
        this._21 = cpuObj.optString("21", "");
        this._22 = cpuObj.optString("22","");
        this._23 = cpuObj.optString("23", "");
        this.worker_cpu = cpuObj.optString("worker_cpu", "");
    }

    public static AdvanceCpuDTO getCpu(JSONObject cpuJson) {
        AdvanceCpuDTO advanceCpuDTO = new AdvanceCpuDTO();

        advanceCpuDTO._0 =cpuJson.optString("0", "");

        return advanceCpuDTO;
    }

}
