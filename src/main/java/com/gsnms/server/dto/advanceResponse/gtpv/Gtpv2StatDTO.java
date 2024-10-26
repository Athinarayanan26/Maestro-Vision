package com.gsnms.server.dto.advanceResponse.gtpv;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Gtpv2StatDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Change Notification Request Num")
    private Object change_notification_request_num;

    @JsonProperty(value = "Change Notification Response Num")
    private Object change_notification_response_num;

    @JsonProperty(value = "Create Indirect Dataforward Tunnel Req Num")
    private Object create_indirect_dataforward_tunnel_req_num;

    @JsonProperty(value = "Create Session Request Num")
    private Object create_session_request_num;

    @JsonProperty(value = "Downlinkdata Notification Ack Num")
    private Object downlinkdata_notification_ack_num;

    @JsonProperty(value = "Downlinkdata Notification Fail Num")
    private Object downlinkdata_notification_fail_num;

    @JsonProperty(value = "Downlinkdata Notification Num")
    private Object downlinkdata_notification_num;

    @JsonProperty(value = "Gtpv2 Num")
    private Object gtpv2_num;

    @JsonProperty(value = "Modify Bearer Request Num")
    private Object modify_bearer_request_num;

    @JsonProperty(value = "No Decode Num")
    private Object no_decode_num;

    @JsonProperty(value = "Pgw Dl Trigger Acknowledge Num")
    private Object pgw_dl_trigger_acknowledge_num;

    @JsonProperty(value = "Pgw Dl Trigger Notification Num")
    private Object pgw_dl_trigger_notification_num;

    @JsonProperty(value = "Piggyback")
    private Object piggyback;

    @JsonProperty(value = "Remote Ue Report Notification Num")
    private Object remote_ue_report_notification_num;

    @JsonProperty(value = "Resume Notification Num")
    private Object resume_notification_num;

    @JsonProperty(value = "Stop Paging Indication Num")
    private Object stop_paging_indication_num;

    @JsonProperty(value = "Suspend Notification Num")
    private Object suspend_notification_num;

    @JsonProperty(value = "Tracesession Activation Num")
    private Object tracesession_activation_num;

    // Constructor with Map input for initializing default values
    public Gtpv2StatDTO(Map<String, Object> stringObjectMap) {
        this.change_notification_request_num = stringObjectMap.getOrDefault("change_notification_request_num", "0");
        this.change_notification_response_num = stringObjectMap.getOrDefault("change_notification_response_num", "0");
        this.create_indirect_dataforward_tunnel_req_num = stringObjectMap.getOrDefault("create_indirect_dataforward_tunnel_req_num", "0");
        this.create_session_request_num = stringObjectMap.getOrDefault("create_session_request_num", "0");
        this.downlinkdata_notification_ack_num = stringObjectMap.getOrDefault("downlinkdata_notification_ack_num", "0");
        this.downlinkdata_notification_fail_num = stringObjectMap.getOrDefault("downlinkdata_notification_fail_num", "0");
        this.downlinkdata_notification_num = stringObjectMap.getOrDefault("downlinkdata_notification_num", "0");
        this.gtpv2_num = stringObjectMap.getOrDefault("gtpv2_num", "0");
        this.modify_bearer_request_num = stringObjectMap.getOrDefault("modify_bearer_request_num", "0");
        this.no_decode_num = stringObjectMap.getOrDefault("no_decode_num", "0");
        this.pgw_dl_trigger_acknowledge_num = stringObjectMap.getOrDefault("pgw_dl_trigger_acknowledge_num", "0");
        this.pgw_dl_trigger_notification_num = stringObjectMap.getOrDefault("pgw_dl_trigger_notification_num", "0");
        this.piggyback = stringObjectMap.getOrDefault("piggyback", "0");
        this.remote_ue_report_notification_num = stringObjectMap.getOrDefault("remote_ue_report_notification_num", "0");
        this.resume_notification_num = stringObjectMap.getOrDefault("resume_notification_num", "0");
        this.stop_paging_indication_num = stringObjectMap.getOrDefault("stop_paging_indication_num", "0");
        this.suspend_notification_num = stringObjectMap.getOrDefault("suspend_notification_num", "0");
        this.tracesession_activation_num = stringObjectMap.getOrDefault("tracesession_activation_num", "0");
    }

    // Method to convert DTO fields to a Map
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();

        if (this.change_notification_request_num != null) map.put("change_notification_request_num", this.change_notification_request_num);
        if (this.change_notification_response_num != null) map.put("change_notification_response_num", this.change_notification_response_num);
        if (this.create_indirect_dataforward_tunnel_req_num != null) map.put("create_indirect_dataforward_tunnel_req_num", this.create_indirect_dataforward_tunnel_req_num);
        if (this.create_session_request_num != null) map.put("create_session_request_num", this.create_session_request_num);
        if (this.downlinkdata_notification_ack_num != null) map.put("downlinkdata_notification_ack_num", this.downlinkdata_notification_ack_num);
        if (this.downlinkdata_notification_fail_num != null) map.put("downlinkdata_notification_fail_num", this.downlinkdata_notification_fail_num);
        if (this.downlinkdata_notification_num != null) map.put("downlinkdata_notification_num", this.downlinkdata_notification_num);
        if (this.gtpv2_num != null) map.put("gtpv2_num", this.gtpv2_num);
        if (this.modify_bearer_request_num != null) map.put("modify_bearer_request_num", this.modify_bearer_request_num);
        if (this.no_decode_num != null) map.put("no_decode_num", this.no_decode_num);
        if (this.pgw_dl_trigger_acknowledge_num != null) map.put("pgw_dl_trigger_acknowledge_num", this.pgw_dl_trigger_acknowledge_num);
        if (this.pgw_dl_trigger_notification_num != null) map.put("pgw_dl_trigger_notification_num", this.pgw_dl_trigger_notification_num);
        if (this.piggyback != null) map.put("piggyback", this.piggyback);
        if (this.remote_ue_report_notification_num != null) map.put("remote_ue_report_notification_num", this.remote_ue_report_notification_num);
        if (this.resume_notification_num != null) map.put("resume_notification_num", this.resume_notification_num);
        if (this.stop_paging_indication_num != null) map.put("stop_paging_indication_num", this.stop_paging_indication_num);
        if (this.suspend_notification_num != null) map.put("suspend_notification_num", this.suspend_notification_num);
        if (this.tracesession_activation_num != null) map.put("tracesession_activation_num", this.tracesession_activation_num);
        return map;
    }

}

