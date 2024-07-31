package com.gsnms.scheduler.dto.advancePacketBroker;

import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

public class InterfaceStatusDTO {



    private String ig;
    private String adminStatus;
    private String duplex;
    private String linkStatus;
    private String mtu;
    private String serviceLinkStatus;
    private String speed;



    // Constructor
    public InterfaceStatusDTO(JSONObject statusObj, String key) {
             this.ig = key;
            this.adminStatus = statusObj.optString("admin_status", "");
            this.duplex = statusObj.optString("duplex", "");
            this.linkStatus = statusObj.optString("link_status", "");
            this.mtu = statusObj.optString("mtu", "");
            this.serviceLinkStatus = statusObj.optString("service_link_status", "");
            this.speed = statusObj.optString("speed", "");




    }

    public InterfaceStatusDTO() {

    }
}
