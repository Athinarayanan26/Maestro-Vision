package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class CpuDTO {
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
    public CpuDTO(JSONObject cpuJson) {
        this._0 = cpuJson.getString("0");
        this._1 = cpuJson.getString("1");
        this._2 = cpuJson.getString("2");
        this._3 = cpuJson.getString("3");
        this._4 = cpuJson.getString("4");
        this._5 = cpuJson.getString("5");
        this._6 = cpuJson.getString("6");
        this._7 = cpuJson.getString("7");
        this._8 = cpuJson.getString("8");
        this._9 = cpuJson.getString("9");
        this._10 = cpuJson.getString("10");
        this._11 = cpuJson.getString("11");
        this._12 = cpuJson.getString("12");
        this._13 = cpuJson.getString("13");
        this._14 = cpuJson.getString("14");
        this._15 = cpuJson.getString("15");
        this._16 = cpuJson.getString("16");
        this._17 = cpuJson.getString("17");
        this._18 = cpuJson.getString("18");
        this._19 = cpuJson.getString("19");
        this._20 = cpuJson.getString("20");
        this._21 = cpuJson.getString("21");
        this._22 = cpuJson.getString("22");
        this._23 = cpuJson.getString("23");
        this.worker_cpu = cpuJson.getString("worker_cpu");


    }
}
