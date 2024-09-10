package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapStatStreamsDTO;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ActionConfigAdditionalListDTO {

    @JsonProperty(value = "Erspan Encapsulation")
    private Object erspan_encapsulation;


    @JsonProperty(value = "Add CPU VLAN")
    private Object add_cpu_vlan;


    @JsonProperty(value = "Add VLAN")
    private Object add_vlan;

    @JsonProperty(value = "Add MAC Tag")
    private Object add_mac_tag;

    @JsonProperty(value = "Add Tenant Tag")
    private Object add_tenant_tag;

    @JsonProperty(value = "Edit MAC")
    private Object edit_mac;

    @JsonProperty(value = "Designated Strip")
    private Object designated_strip;

    @JsonProperty(value = "VXLAN Encapsulation")
    private Object vxlan_encapsulation;

    @JsonProperty(value = "Time Stamping")
    private Object time_stamping;

    @JsonProperty(value = "Slice")
    private Object slice;

    @JsonProperty(value = "Remove Tunnel Header VXLAN")
    private Object remove_tunnel_header_vxlan;

    @JsonProperty(value = "Remove Tunnel Header MPLS")
    private Object remove_tunnel_header_mpls;

    @JsonProperty(value = "Remove Tunnel Header VLAN")
    private Object remove_tunnel_header_vlan;

    @JsonProperty(value = "Remove Tunnel Header GRE")
    private Object remove_tunnel_header_gre;

    @JsonProperty(value = "GRE Encapsulation")
    private Object gre_encapsulation;

    @JsonProperty(value = "Desensitization")
    private Object desensitization;

    @JsonProperty(value = "Refill DMAC Hash")
    private Object refill_dmac_hash;

    @JsonProperty(value = "Sample Output")
    private Object sample_output;

    public ActionConfigAdditionalListDTO(Map<String, Object> mapServerObj) {
        if (mapServerObj.containsKey("erspan_encapsulation")) {
            Map<String, Object> encapObj = (Map<String, Object>) mapServerObj.get("erspan_encapsulation");
            this.erspan_encapsulation = new ActionConfigEncapsListDTO(encapObj);
        }
        if (mapServerObj.containsKey("add_cpu_vlan")) {
            Map<String, Object> cpuObj = (Map<String, Object>) mapServerObj.get("add_cpu_vlan");
            this.add_cpu_vlan = new ActionConfigCpuListDTO(cpuObj);
        }
        if (mapServerObj.containsKey("add_vlan")) {
            Map<String, Object> vlanObj = (Map<String, Object>) mapServerObj.get("add_vlan");
            this.add_vlan = new ActionConfigVlanListDTO(vlanObj);
        }
        if (mapServerObj.containsKey("add_mac_tag")) {
            Map<String, Object> obj = (Map<String, Object>) mapServerObj.get("add_mac_tag");
            this.add_mac_tag = new ActionConfigMacListDTO(obj);
        }

        if (mapServerObj.containsKey("add_tenant_tag")) {
            Map<String, Object> obj1 = (Map<String, Object>) mapServerObj.get("add_tenant_tag");
            this.add_tenant_tag = new ActionConfigTenantListDTO(obj1);
        }

        if (mapServerObj.containsKey("edit_mac")) {
            Map<String, Object> obj2 = (Map<String, Object>) mapServerObj.get("edit_mac");
            this.edit_mac = new ActionConfigEditMacDTO(obj2);
        }

        if (mapServerObj.containsKey("designated_strip")) {
            Map<String, Object> obj3 = (Map<String, Object>) mapServerObj.get("designated_strip");
            this.designated_strip = new ActionConfigStripDTO(obj3);
        }

        if (mapServerObj.containsKey("vxlan_encapsulation")) {
            Map<String, Object> obj4 = (Map<String, Object>) mapServerObj.get("vxlan_encapsulation");
            this.vxlan_encapsulation = new ActionConfigVxlanDTO(obj4);
        }

        if (mapServerObj.containsKey("time_stamping")) {
            Map<String, Object> obj5 = (Map<String, Object>) mapServerObj.get("time_stamping");
            this.time_stamping = new ActionConfigTimeDTO(obj5);
        }

        if (mapServerObj.containsKey("slice")) {
            Map<String, Object> obj6 = (Map<String, Object>) mapServerObj.get("slice");
            this.slice = new ActionConfigsliceDTO(obj6);
        }

        if (mapServerObj.containsKey("remove_tunnel_header_vxlan")) {
            Map<String, Object> obj7 = (Map<String, Object>) mapServerObj.get("remove_tunnel_header_vxlan");
            this.remove_tunnel_header_vxlan = new ActionConfigTunnelVxlanDTO(obj7);
        }

        if (mapServerObj.containsKey("remove_tunnel_header_mpls")) {
            Map<String, Object> obj8 = (Map<String, Object>) mapServerObj.get("remove_tunnel_header_mpls");
            this.remove_tunnel_header_mpls = new ActionConfigTunnelMplsDTO(obj8);
        }

        if (mapServerObj.containsKey("remove_tunnel_header_vlan")) {
            Map<String, Object> obj9 = (Map<String, Object>) mapServerObj.get("remove_tunnel_header_vlan");
            this.remove_tunnel_header_vlan = new ActionConfigTunnelVlanDTO(obj9);
        }

        if (mapServerObj.containsKey("remove_tunnel_header_gre")) {
            Map<String, Object> mapObj = (Map<String, Object>) mapServerObj.get("remove_tunnel_header_gre");
            this.remove_tunnel_header_gre = new ActionConfigTunnelGreDTO(mapObj);
        }

        if (mapServerObj.containsKey("gre_encapsulation")) {
            Map<String, Object> mapObj1 = (Map<String, Object>) mapServerObj.get("gre_encapsulation");
            this.gre_encapsulation = new ActionConfigTunnelGreEncapsDTO(mapObj1);
        }

        if (mapServerObj.containsKey("desensitization")) {
            Map<String, Object> mapObj2 = (Map<String, Object>) mapServerObj.get("desensitization");
            this.desensitization = new ActionConfigDesensitizeDTO(mapObj2);
        }

        if (mapServerObj.containsKey("refill_dmac_hash")) {
            Map<String, Object> mapObj3 = (Map<String, Object>) mapServerObj.get("refill_dmac_hash");
            this.refill_dmac_hash = new ActionConfigDmacDTO(mapObj3);

        }

        if (mapServerObj.containsKey("sample_output")) {
            Map<String, Object> mapObj4 = (Map<String, Object>) mapServerObj.get("sample_output");
            this.sample_output = new ActionConfigSampleDTO(mapObj4);

        }
    }

}
