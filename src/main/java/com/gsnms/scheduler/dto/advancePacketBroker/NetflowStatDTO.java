package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

@Data
@AllArgsConstructor
@NoArgsConstructor


public class NetflowStatDTO {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private int netflowSessionCreate;
    private int netflowSessionDelete;
    private int netflowDataSubmitTimer;
    private int netflowDataDeleteTimer;
    private int netflowDataSubmitTimerFail;
    private int netflowSendTempaltePkts;
    private int netflowSendDataPkts;
    private int packageSequence;

    private int collectedBytesCnt;
    private int collectedPktCnt;
    private int reserved;


    //	public static NetflowStatDTO getStat(JSONObject jsonObject) {
//		NetflowStatDTO netflowstat = new NetflowStatDTO();
//
//		netflowstat.netflowSessionCreate = jsonObject.optInt("netflow_session_create", 0);
//		netflowstat.netflowSessionDelete = jsonObject.optInt("netflow_session_delete", 0);
//		netflowstat.netflowDataSubmitTimer = jsonObject.optInt("netflow_data_submit_timer", 0);
//		netflowstat.netflowDataDeleteTimer = jsonObject.optInt("netflow_data_delete_timer", 0);
//		netflowstat.netflowDataSubmitTimerFail = jsonObject.optInt("netflow_data_submit_timer_fail", 0);
//		netflowstat.netflowSendTempaltePkts = jsonObject.optInt("netflow_send_tempalte_pkts", 0);
//		netflowstat.netflowSendDataPkts = jsonObject.optInt("netflow_send_data_pkts", 0);
//		netflowstat.packageSequence = jsonObject.optInt("package_sequence", 0);
//		return netflowstat;
//	}
    public NetflowStatDTO(JSONObject jsonObject) {

        this.netflowSessionCreate = jsonObject.optInt("netflow_session_create", 0);
        this.netflowSessionDelete = jsonObject.optInt("netflow_session_delete", 0);
        this.netflowDataSubmitTimer = jsonObject.optInt("netflow_data_submit_timer", 0);
        this.netflowDataDeleteTimer = jsonObject.optInt("netflow_data_delete_timer", 0);
        this.netflowDataSubmitTimerFail = jsonObject.optInt("netflow_data_submit_timer_fail", 0);
        this.netflowSendTempaltePkts = jsonObject.optInt("netflow_send_tempalte_pkts", 0);
        this.netflowSendDataPkts = jsonObject.optInt("netflow_send_data_pkts", 0);
        this.packageSequence = jsonObject.optInt("package_sequence", 0);
        this.collectedPktCnt = jsonObject.optInt("collected_pkt_cnt", 0);
        this.collectedBytesCnt = jsonObject.optInt("collected_bytes_cnt", 0);
        this.reserved = jsonObject.optInt("reserved", 0);

    }
}

