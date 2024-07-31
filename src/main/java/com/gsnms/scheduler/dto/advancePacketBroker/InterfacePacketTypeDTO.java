package com.gsnms.scheduler.dto.advancePacketBroker;

import org.json.JSONObject;

public class InterfacePacketTypeDTO {



    private int gre;
    private int mpls;
    private int vlan;
    private int vxlan;


    public static InterfacePacketTypeDTO getBps(JSONObject bpsObj) {
        InterfacePacketTypeDTO bpsDTO = new InterfacePacketTypeDTO();
        bpsDTO.gre = bpsObj.optInt("gre",0);
        bpsDTO.mpls = bpsObj.optInt("gre",0);
        bpsDTO.gre = bpsObj.optInt("gre",0);
        bpsDTO.gre = bpsObj.optInt("gre",0);
        return bpsDTO;
    }

    public static InterfacePacketTypeDTO getOctets(JSONObject octetsObj) {
        InterfacePacketTypeDTO octetsDTO = new InterfacePacketTypeDTO();
        octetsDTO.gre = octetsObj.optInt("gre",0);
        octetsDTO.mpls = octetsObj.optInt("gre",0);
        octetsDTO.gre = octetsObj.optInt("gre",0);
        octetsDTO.gre = octetsObj.optInt("gre",0);
        return octetsDTO;
    }

    public static InterfacePacketTypeDTO getPackets(JSONObject packetsObj) {
        InterfacePacketTypeDTO packetsDTO = new InterfacePacketTypeDTO();
        packetsDTO.gre = packetsObj.optInt("gre",0);
        packetsDTO.mpls = packetsObj.optInt("gre",0);
        packetsDTO.gre = packetsObj.optInt("gre",0);
        packetsDTO.gre = packetsObj.optInt("gre",0);
        return packetsDTO;
    }

    public static InterfacePacketTypeDTO getPps(JSONObject ppsObj) {
        InterfacePacketTypeDTO ppsDTO = new InterfacePacketTypeDTO();
        ppsDTO.gre = ppsObj.optInt("gre",0);
        ppsDTO.mpls = ppsObj.optInt("gre",0);
        ppsDTO.gre = ppsObj.optInt("gre",0);
        ppsDTO.gre = ppsObj.optInt("gre",0);
        return ppsDTO;
    }
}
