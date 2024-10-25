package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapStatStreamsDTO;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.HashMap;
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


    private Map<String, Object> additionalAttributes;

    public  ActionConfigAdditionalListDTO(Map<String, Object> mapServerObj) {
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


    public Map<String, Object> toMap(Map<String, Object> dynamicAttributes) {
        System.out.println("sow dynamicKey====" + dynamicAttributes);
        Map<String, Object> resultMap = new HashMap<>();

        // Printing erspanEncapsulation for debugging (you can remove this line in production)
        System.out.println("erspanEncapsulation: " + erspan_encapsulation);


        // Iterate through the dynamicAttributes and process each key-value pair
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            System.out.println("======entering=======");
            String key = entry.getKey();
            String value = entry.getValue().toString();

            // Split the key by '/'
            String[] parts = key.split("/");

            System.out.println("parts"+parts[0]);

            String method;

            // Original method
            if (parts.length >= 2 && "Erspan Encapsulation".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "erspan_encapsulation";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigEncapsListDTO interfaceDTO = new ActionConfigEncapsListDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }


            if (parts.length >= 2 && "Add CPU VLAN".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "add_cpu_vlan";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigCpuListDTO interfaceDTO = new ActionConfigCpuListDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Add VLAN".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "add_vlan";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigVlanListDTO interfaceDTO = new ActionConfigVlanListDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Add MAC Tag".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "add_mac_tag";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigMacListDTO interfaceDTO = new ActionConfigMacListDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Add Tenant Tag".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "add_tenant_tag";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigTenantListDTO interfaceDTO = new ActionConfigTenantListDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Designated Strip".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "designated_strip";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigStripDTO interfaceDTO = new ActionConfigStripDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "VXLAN Encapsulation".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "vxlan_encapsulation";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigVxlanDTO interfaceDTO = new ActionConfigVxlanDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Time Stamping".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "time_stamping";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigTimeDTO interfaceDTO = new ActionConfigTimeDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }


            if (parts.length >= 2 && "Slice".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "slice";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigsliceDTO interfaceDTO = new ActionConfigsliceDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Remove Tunnel Header VXLAN".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "remove_tunnel_header_vxlan";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigTunnelVxlanDTO interfaceDTO = new ActionConfigTunnelVxlanDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Remove Tunnel Header MPLS".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "remove_tunnel_header_mpls";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigTunnelMplsDTO interfaceDTO = new ActionConfigTunnelMplsDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Remove Tunnel Header VLAN".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "remove_tunnel_header_vlan";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigTunnelVlanDTO interfaceDTO = new ActionConfigTunnelVlanDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Remove Tunnel Header GRE".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "remove_tunnel_header_gre";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigTunnelGreDTO interfaceDTO = new ActionConfigTunnelGreDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "GRE Encapsulation".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "gre_encapsulation";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigTunnelGreEncapsDTO interfaceDTO = new ActionConfigTunnelGreEncapsDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Desensitization".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "desensitization";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigDesensitizeDTO interfaceDTO = new ActionConfigDesensitizeDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Refill DMAC Hash".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "refill_dmac_hash";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigDmacDTO interfaceDTO = new ActionConfigDmacDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

            if (parts.length >= 2 && "Sample Output".equals(parts[0])) {
                System.out.println("parts.length: " + parts.length);

                // Initialize method and remaining attributes
                method = "sample_output";
                String remainingKey = parts[1]; // e.g., "Erspan Dmac"

                Map<String, Object> remainingAttributes = Map.of(remainingKey, value);

                // Create ActionConfigEncapsListDTO and extract dynamic attributes
                ActionConfigSampleDTO interfaceDTO = new ActionConfigSampleDTO(new HashMap<>());
                Map<String, Object> dynamicAttributesValue = interfaceDTO.toMap(remainingAttributes);

                // Call the new function to add dynamic attributes to the resultMap
                addDynamicAttributesToMap(method, dynamicAttributesValue, resultMap);
            }

        }
        return resultMap;
    }

    private void addDynamicAttributesToMap(String method, Map<String, Object> dynamicAttributes, Map<String, Object> resultMap) {
        if (dynamicAttributes != null && !dynamicAttributes.isEmpty()) {
            dynamicAttributes.forEach((key, val) -> {
                String flattenedKey = method + "/" + key;
                resultMap.put(flattenedKey, val);
            });
        }
    }

/*
    public Object toPatchMap() {
        Map<String, Object> map = new HashMap<>();
        if (erspan_encapsulation != null) map.put("erspan_encapsulation", erspan_encapsulation.toPatchMap());
        if (add_cpu_vlan != null) map.put("add_cpu_vlan", add_cpu_vlan.toPatchMap());
        if (add_vlan != null) map.put("add_vlan", add_vlan.toPatchMap());
        if (add_mac_tag != null) map.put("add_mac_tag", add_mac_tag.toPatchMap());
        if (add_tenant_tag != null) map.put("add_tenant_tag", add_tenant_tag.toPatchMap());
        if (edit_mac != null) map.put("edit_mac", edit_mac.toPatchMap());
        if (designated_strip != null) map.put("designated_strip", designated_strip.toPatchMap());
        if (vxlan_encapsulation != null) map.put("vxlan_encapsulation", vxlan_encapsulation.toPatchMap());
        if (time_stamping != null) map.put("time_stamping", time_stamping.toPatchMap());
        if (slice != null) map.put("slice", slice.toPatchMap());
        if (remove_tunnel_header_vxlan != null)
            map.put("remove_tunnel_header_vxlan", remove_tunnel_header_vxlan.toPatchMap());
        if (remove_tunnel_header_mpls != null)
            map.put("remove_tunnel_header_mpls", remove_tunnel_header_mpls.toPatchMap());
        if (remove_tunnel_header_vlan != null)
            map.put("remove_tunnel_header_vlan", remove_tunnel_header_vlan.toPatchMap());
        if (remove_tunnel_header_gre != null) map.put("remove_tunnel_header_gre", remove_tunnel_header_gre.toPatchMap());
        if (gre_encapsulation != null) map.put("gre_encapsulation", gre_encapsulation.toPatchMap());
        if (desensitization != null) map.put("desensitization", desensitization.toPatchMap());
        if (refill_dmac_hash != null) map.put("refill_dmac_hash", refill_dmac_hash.toPatchMap());
        //if (sample_output != null) map.put("sample_output", sample_output.toMap());
        return map;
    }*/
}









