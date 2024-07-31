package com.gsnms.scheduler.dto.advancePacketBroker;

import org.json.JSONObject;

public class InterfaceStatusListDTO {
    private String ig;
    private String adminStatus;
    private String duplex;
    private String linkStatus;
    private String mtu;
    private String serviceLinkStatus;
    private String speed;


    public static InterfaceStatusListDTO getStatusList(JSONObject statusObj) {
        InterfaceStatusListDTO statusListDTO = new InterfaceStatusListDTO();

        //    JSONObject interfaceObj = jsonObject.getJSONObject(key);
          //  this.ig = key;
        statusListDTO.adminStatus = statusObj.optString("admin_status", "");
        statusListDTO.duplex = statusObj.optString("duplex", "");
        statusListDTO.linkStatus = statusObj.optString("link_status", "");
        statusListDTO.mtu = statusObj.optString("mtu", "");
        statusListDTO.serviceLinkStatus = statusObj.optString("service_link_status", "");
        statusListDTO.speed = statusObj.optString("speed", "");
        return statusListDTO;
    }
}
