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

    private double _0;
    private double _1;
    private double _10;
    private double _11;
    private double _12;
    private double _13;
    private double _14;
    private double _15;
    private double _16;
    private double _17;
    private double _18;
    private double _19;
    private double _2;
    private double _20;
    private double _21;
    private double _22;
    private double _23;
    private double _3;
    private double _4;
    private double _5;
    private double _6;
    private double _7;
    private double _8;
    private double _9;
    private double worker_cpu;

    public AdvanceCpuDTO(JSONObject cpuObj) {
        this._0 = cpuObj.optDouble("0", 0.0);
        this._1 = cpuObj.optDouble("1", 0.0);
        this._2 = cpuObj.optDouble("2", 0.0);
        this._3 = cpuObj.optDouble("3", 0.0);
        this._4 = cpuObj.optDouble("4", 0.0);
        this._5 = cpuObj.optDouble("5", 0.0);
        this._6 = cpuObj.optDouble("6", 0.0);
        this._7 = cpuObj.optDouble("7", 0.0);
        this._8 = cpuObj.optDouble("8", 0.0);
        this._9 = cpuObj.optDouble("9", 0.0);
        this._10 = cpuObj.optDouble("10", 0.0);
        this._11 = cpuObj.optDouble("11", 0.0);
        this._12 = cpuObj.optDouble("12", 0.0);
        this._13 = cpuObj.optDouble("13", 0.0);
        this._14 = cpuObj.optDouble("14", 0.0);
        this._15 = cpuObj.optDouble("15", 0.0);
        this._16 = cpuObj.optDouble("16", 0.0);
        this._17 = cpuObj.optDouble("17", 0.0);
        this._18 = cpuObj.optDouble("18", 0.0);
        this._19 = cpuObj.optDouble("19", 0.0);
        this._20 = cpuObj.optDouble("20", 0.0);
        this._21 = cpuObj.optDouble("21", 0.0);
        this._22 = cpuObj.optDouble("22",0.0);
        this._23 = cpuObj.optDouble("23", 0.0);
        this.worker_cpu = cpuObj.optDouble("worker_cpu", 0.0);
    }

    public static AdvanceCpuDTO getCpu(JSONObject cpuJson) {
        return new AdvanceCpuDTO(cpuJson);
    }

}
