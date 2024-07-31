package com.gsnms.scheduler.dto.advancePacketBroker;

import org.json.JSONObject;

public class InterfaceStatdeduplicationDTO {

    private int deleteTimer;
    private int deleteTimerGroup;
    private int inputPkt;
    private int samePkt;
    private int submitTimer;
    private int submitTimerGroup;
    private int submitTimerGroupFail;



    public static InterfaceStatdeduplicationDTO getStat(JSONObject statObj) {
        InterfaceStatdeduplicationDTO duplicationDTO = new InterfaceStatdeduplicationDTO();

        duplicationDTO.deleteTimer = statObj.optInt("delete_timer", 0);
        duplicationDTO.deleteTimerGroup = statObj.optInt("delete_timer_group", 0);
        duplicationDTO.inputPkt = statObj.optInt("input_pkt", 0);
        duplicationDTO.samePkt = statObj.optInt("same_pkt", 0);
        duplicationDTO.submitTimer = statObj.optInt("submit_timer", 0);
        duplicationDTO.submitTimerGroup = statObj.optInt("submit_timer_group", 0);
        duplicationDTO.submitTimerGroupFail = statObj.optInt("submit_timer_group_fail", 0);
        return duplicationDTO;

    }
}
