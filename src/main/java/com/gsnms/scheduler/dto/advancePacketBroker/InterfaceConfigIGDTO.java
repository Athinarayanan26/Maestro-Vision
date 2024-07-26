package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.json.JSONArray;
import org.springframework.data.annotation.Id;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceConfigIGDTO {
    @Id
    private String id;

    @ArangoId
    private String arangoId;


    private String  alias;
    private String deduplicationEnable;
    private String ignoreL5Node;

    private String interfaceType;
//    private List<String> portList;
    private InterfaceIngressConfigDTO ingressConfig;
//    private InterfaceIpReassConfigDTO ipReassConfig;
//
//    private InterfaceTcpEncapConfigDTO tcpEncapConfig;
//    private InterfaceTcpReassConfigDTO tcpReassConfig;
//    private InterfaceTcpIpStackConfigDTO tcpIpStackConfig;
    private String vidTrafIdentificationEnable;


    public InterfaceConfigIGDTO(JSONObject jsonObject) {
        this.alias = jsonObject.optString("alias", "");
        this.deduplicationEnable = jsonObject.optString("deduplication_enable", "");
        this.ignoreL5Node = jsonObject.optString("ignore_l5_node", "");
        this.ingressConfig = new InterfaceIngressConfigDTO(jsonObject.optJSONObject("ingress_config"));
        this.interfaceType = jsonObject.optString("interface_type", "");
//        this.ipReassConfig = new InterfaceIpReassConfigDTO(jsonObject.optJSONObject("ip_reass_config"));
//        this.portList = jsonArrayToStringList(jsonObject.optJSONArray("port_list"));
//        this.tcpEncapConfig = new InterfaceTcpEncapConfigDTO(jsonObject.optJSONObject("tcp_encap_config"));
//        this.tcpReassConfig = new InterfaceTcpReassConfigDTO(jsonObject.optJSONObject("tcp_reass_config"));
//        this.tcpIpStackConfig = new InterfaceTcpIpStackConfigDTO(jsonObject.optJSONObject("tcpip_stack_config"));
        this.vidTrafIdentificationEnable = jsonObject.optString("vid_traf_identification_enable", "");
    }

    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optString)
                .collect(Collectors.toList()) : null;
    }
}