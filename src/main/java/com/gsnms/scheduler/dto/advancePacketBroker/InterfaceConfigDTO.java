package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceConfigDTO {
    @Id
    private String id;

    @ArangoId
    private String arangoId;
   // private Object IG; //i am using this

      // private InterfaceConfigIGDTO IG;


    private String ig;
    private String  alias;
    private String deduplicationEnable;
    private String ignoreL5Node;

    private String interfaceType;
    private List<String> portList;
    private InterfaceIngressConfigDTO ingressConfig;
    private InterfaceIpReassConfigDTO ipReassConfig;
    private InterfaceTcpEncapConfigDTO tcpEncapConfig;
    private InterfaceTcpReassConfigDTO tcpReassConfig;
    private InterfaceTcpIpStackConfigDTO tcpIpStackConfig;
    private String vidTrafIdentificationEnable;



    public InterfaceConfigDTO(JSONObject interfaceObj) {

            int size = interfaceObj.keySet().size();
        for (String key : interfaceObj.keySet()) {

            JSONObject jsonObject = interfaceObj.getJSONObject(key);
            //InterfaceConfigIGDTO interfaceIg = new InterfaceConfigIGDTO();
           this.ig = key;
            this.alias = jsonObject.optString("alias", "");
            this.deduplicationEnable = jsonObject.optString("deduplication_enable", "");
            this.ignoreL5Node = jsonObject.optString("ignore_l5_node", "");
            this.ingressConfig = new InterfaceIngressConfigDTO(jsonObject.optJSONObject("ingress_config"));
            this.interfaceType = jsonObject.optString("interface_type", "");
            this.ipReassConfig = new InterfaceIpReassConfigDTO(jsonObject.optJSONObject("ip_reass_config"));
            this.portList = jsonArrayToStringList(jsonObject.optJSONArray("port_list"));
            this.tcpEncapConfig = new InterfaceTcpEncapConfigDTO(jsonObject.optJSONObject("tcp_encap_config"));
            this.tcpReassConfig = new InterfaceTcpReassConfigDTO(jsonObject.optJSONObject("tcp_reass_config"));
            this.tcpIpStackConfig = new InterfaceTcpIpStackConfigDTO(jsonObject.optJSONObject("tcpip_stack_config"));
            this.vidTrafIdentificationEnable = jsonObject.optString("vid_traf_identification_enable", "");
           // return interfaceIg;

        }
    }

    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optString)
                .collect(Collectors.toList()) : null;
    }
    // private List<InterfaceConfigIGDTO> IGs;
  //  private String igKey;

    public static InterfaceConfigDTO getInterfaceConfigDTO(JSONObject jsonObject) {
       System.out.println("===========json object==========" + jsonObject);

        JSONObject igObj = null;
        for (String key : jsonObject.keySet()) {
            //int i = 1;
            if (key.startsWith("IG")) {
                igObj = jsonObject.getJSONObject(key);
                System.out.println("===========Processing key: " + key + "==========");
              // this.igKey = key;
                //this.IG = InterfaceConfigIGDTO.getIgList(igObj);

                InterfaceConfigDTO interfaceConfigDTO = new InterfaceConfigDTO();
               JSONObject interfaceObj = jsonObject.getJSONObject(key);
             //   interfaceConfigDTO.setIG(InterfaceConfigIGDTO.getIgList(interfaceObj));
                return interfaceConfigDTO;




                //IGs.add(InterfaceConfigIGDTO.getIgList(igObj));
                //System.out.println("==================interfaceConfigDTO============" + interfaceConfigDTO);
            }
        }
        return null;
    }
}