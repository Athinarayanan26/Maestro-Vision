package com.gsnms.server.dto.advanceResponse;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemCpuDTO {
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

    public static SystemCpuDTO getCpu(JSONObject cpuObj) {
        SystemCpuDTO systemCpuDTO = new SystemCpuDTO();
        systemCpuDTO._0 = cpuObj.optString("0", "");
        systemCpuDTO._0 = cpuObj.optString("0", "");
        systemCpuDTO._1 = cpuObj.optString("1", "");
        systemCpuDTO._2 = cpuObj.optString("2", "");
        systemCpuDTO._3 = cpuObj.optString("3", "");
        systemCpuDTO._4 = cpuObj.optString("4", "");
        systemCpuDTO._5 = cpuObj.optString("5", "");
        systemCpuDTO._6 = cpuObj.optString("6", "");
        systemCpuDTO._7 = cpuObj.optString("7", "");
        systemCpuDTO._8 = cpuObj.optString("8", "");
        systemCpuDTO._9 = cpuObj.optString("9", "");
        systemCpuDTO._10 = cpuObj.optString("10", "");
        systemCpuDTO._11 = cpuObj.optString("11", "");
        systemCpuDTO._12 = cpuObj.optString("12", "");
        systemCpuDTO._13 = cpuObj.optString("13", "");
        systemCpuDTO._14 = cpuObj.optString("14", "");
        systemCpuDTO._15 = cpuObj.optString("15", "");
        systemCpuDTO._16 = cpuObj.optString("16", "");
        systemCpuDTO._17 = cpuObj.optString("17", "");
        systemCpuDTO._18 = cpuObj.optString("18", "");
        systemCpuDTO._19 = cpuObj.optString("19", "");
        systemCpuDTO._20 = cpuObj.optString("20", "");
        systemCpuDTO._21 = cpuObj.optString("21", "");
        systemCpuDTO._22 = cpuObj.optString("22", "");
        systemCpuDTO._23 = cpuObj.optString("23", "");
        systemCpuDTO.worker_cpu = cpuObj.optString("worker_cpu", "");

        return systemCpuDTO;
    }
}
