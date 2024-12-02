package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapStatStreamsDTO;
import com.gsnms.server.utils.AdvanceCommonUtils;


import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;


import java.util.HashMap;

import java.util.Map;
import java.util.HashMap;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ActionConfigAdditionalListDTO {

    @JsonProperty(value = "Erspan Encapsulation")
    private ActionConfigEncapsListDTO erspan_encapsulation;

    @JsonProperty(value = "Add CPU VLAN")
    private ActionConfigCpuListDTO add_cpu_vlan;

    @JsonProperty(value = "Add VLAN")
    private ActionConfigVlanListDTO add_vlan;

    @JsonProperty(value = "Add MAC Tag")
    private ActionConfigMacListDTO add_mac_tag;

    @JsonProperty(value = "Add Tenant Tag")
    private ActionConfigTenantListDTO add_tenant_tag;

    @JsonProperty(value = "Edit MAC")
    private ActionConfigEditMacDTO edit_mac;

    @JsonProperty(value = "Designated Strip")
    private ActionConfigStripDTO designated_strip;

    @JsonProperty(value = "VXLAN Encapsulation")
    private ActionConfigVxlanDTO vxlan_encapsulation;

    @JsonProperty(value = "Time Stamping")
    private ActionConfigTimeDTO time_stamping;

    @JsonProperty(value = "Slice")
    private ActionConfigsliceDTO slice;

    @JsonProperty(value = "Remove Tunnel Header VXLAN")
    private ActionConfigTunnelVxlanDTO remove_tunnel_header_vxlan;

    @JsonProperty(value = "Remove Tunnel Header MPLS")
    private ActionConfigTunnelMplsDTO remove_tunnel_header_mpls;

    @JsonProperty(value = "Remove Tunnel Header VLAN")
    private ActionConfigTunnelVlanDTO remove_tunnel_header_vlan;

    @JsonProperty(value = "Remove Tunnel Header GRE")
    private ActionConfigTunnelGreDTO remove_tunnel_header_gre;

    @JsonProperty(value = "GRE Encapsulation")
    private ActionConfigTunnelGreEncapsDTO gre_encapsulation;

    @JsonProperty(value = "Desensitization")
    private ActionConfigDesensitizeDTO desensitization;

    @JsonProperty(value = "Refill DMAC Hash")
    private ActionConfigDmacDTO refill_dmac_hash;

    @JsonProperty(value = "Sample Output")
    private ActionConfigSampleDTO sample_output;


    // Constructor to initialize from mapServerObj
    public ActionConfigAdditionalListDTO(Map<String, Object> mapServerObj) {
        this.erspan_encapsulation = mapServerObj.containsKey("erspan_encapsulation")
                ? new ActionConfigEncapsListDTO((Map<String, Object>) mapServerObj.get("erspan_encapsulation"))
                : new ActionConfigEncapsListDTO(new HashMap<>());

        this.add_cpu_vlan = mapServerObj.containsKey("add_cpu_vlan")
                ? new ActionConfigCpuListDTO((Map<String, Object>) mapServerObj.get("add_cpu_vlan"))
                : new ActionConfigCpuListDTO(new HashMap<>());

        this.add_vlan = mapServerObj.containsKey("add_vlan")
                ? new ActionConfigVlanListDTO((Map<String, Object>) mapServerObj.get("add_vlan"))
                : new ActionConfigVlanListDTO(new HashMap<>());

        this.add_mac_tag = mapServerObj.containsKey("add_mac_tag")
                ? new ActionConfigMacListDTO((Map<String, Object>) mapServerObj.get("add_mac_tag"))
                : new ActionConfigMacListDTO(new HashMap<>());

        this.add_tenant_tag = mapServerObj.containsKey("add_tenant_tag")
                ? new ActionConfigTenantListDTO((Map<String, Object>) mapServerObj.get("add_tenant_tag"))
                : new ActionConfigTenantListDTO(new HashMap<>());

        this.edit_mac = mapServerObj.containsKey("edit_mac")
                ? new ActionConfigEditMacDTO((Map<String, Object>) mapServerObj.get("edit_mac"))
                : new ActionConfigEditMacDTO(new HashMap<>());

        this.designated_strip = mapServerObj.containsKey("designated_strip")
                ? new ActionConfigStripDTO((Map<String, Object>) mapServerObj.get("designated_strip"))
                : new ActionConfigStripDTO(new HashMap<>());

        this.vxlan_encapsulation = mapServerObj.containsKey("vxlan_encapsulation")
                ? new ActionConfigVxlanDTO((Map<String, Object>) mapServerObj.get("vxlan_encapsulation"))
                : new ActionConfigVxlanDTO(new HashMap<>());

        this.time_stamping = mapServerObj.containsKey("time_stamping")
                ? new ActionConfigTimeDTO((Map<String, Object>) mapServerObj.get("time_stamping"))
                : new ActionConfigTimeDTO(new HashMap<>());

        this.slice = mapServerObj.containsKey("slice")
                ? new ActionConfigsliceDTO((Map<String, Object>) mapServerObj.get("slice"))
                : new ActionConfigsliceDTO(new HashMap<>());

        this.remove_tunnel_header_vxlan = mapServerObj.containsKey("remove_tunnel_header_vxlan")
                ? new ActionConfigTunnelVxlanDTO((Map<String, Object>) mapServerObj.get("remove_tunnel_header_vxlan"))
                : new ActionConfigTunnelVxlanDTO(new HashMap<>());

        this.remove_tunnel_header_mpls = mapServerObj.containsKey("remove_tunnel_header_mpls")
                ? new ActionConfigTunnelMplsDTO((Map<String, Object>) mapServerObj.get("remove_tunnel_header_mpls"))
                : new ActionConfigTunnelMplsDTO(new HashMap<>());

        this.remove_tunnel_header_vlan = mapServerObj.containsKey("remove_tunnel_header_vlan")
                ? new ActionConfigTunnelVlanDTO((Map<String, Object>) mapServerObj.get("remove_tunnel_header_vlan"))
                : new ActionConfigTunnelVlanDTO(new HashMap<>());

        this.remove_tunnel_header_gre = mapServerObj.containsKey("remove_tunnel_header_gre")
                ? new ActionConfigTunnelGreDTO((Map<String, Object>) mapServerObj.get("remove_tunnel_header_gre"))
                : new ActionConfigTunnelGreDTO(new HashMap<>());

        this.gre_encapsulation = mapServerObj.containsKey("gre_encapsulation")
                ? new ActionConfigTunnelGreEncapsDTO((Map<String, Object>) mapServerObj.get("gre_encapsulation"))
                : new ActionConfigTunnelGreEncapsDTO(new HashMap<>());

        this.desensitization = mapServerObj.containsKey("desensitization")
                ? new ActionConfigDesensitizeDTO((Map<String, Object>) mapServerObj.get("desensitization"))
                : new ActionConfigDesensitizeDTO(new HashMap<>());

        this.refill_dmac_hash = mapServerObj.containsKey("refill_dmac_hash")
                ? new ActionConfigDmacDTO((Map<String, Object>) mapServerObj.get("refill_dmac_hash"))
                : new ActionConfigDmacDTO(new HashMap<>());

        this.sample_output = mapServerObj.containsKey("sample_output")
                ? new ActionConfigSampleDTO((Map<String, Object>) mapServerObj.get("sample_output"))
                : new ActionConfigSampleDTO(new HashMap<>());
    }


/*    public ActionConfigAdditionalListDTO(Map<String, Object> mapServerObj) {

        if (mapServerObj.containsKey("erspan_encapsulation")) {
            this.erspan_encapsulation = new ActionConfigEncapsListDTO((Map<String, Object>) mapServerObj.get("erspan_encapsulation"));
        }
        if (mapServerObj.containsKey("add_cpu_vlan")) {
            this.add_cpu_vlan = new ActionConfigCpuListDTO((Map<String, Object>) mapServerObj.get("add_cpu_vlan"));
        }
        if (mapServerObj.containsKey("add_vlan")) {
            this.add_vlan = new ActionConfigVlanListDTO((Map<String, Object>) mapServerObj.get("add_vlan"));
        }
        if (mapServerObj.containsKey("add_mac_tag")) {
            this.add_mac_tag = new ActionConfigMacListDTO((Map<String, Object>) mapServerObj.get("add_mac_tag"));
        }
        if (mapServerObj.containsKey("add_tenant_tag")) {
            this.add_tenant_tag = new ActionConfigTenantListDTO((Map<String, Object>) mapServerObj.get("add_tenant_tag"));
        }
        if (mapServerObj.containsKey("edit_mac")) {
            this.edit_mac = new ActionConfigEditMacDTO((Map<String, Object>) mapServerObj.get("edit_mac"));
        }
        if (mapServerObj.containsKey("designated_strip")) {
            this.designated_strip = new ActionConfigStripDTO((Map<String, Object>) mapServerObj.get("designated_strip"));
        }
        if (mapServerObj.containsKey("vxlan_encapsulation")) {
            this.vxlan_encapsulation = new ActionConfigVxlanDTO((Map<String, Object>) mapServerObj.get("vxlan_encapsulation"));
        }
        if (mapServerObj.containsKey("time_stamping")) {
            this.time_stamping = new ActionConfigTimeDTO((Map<String, Object>) mapServerObj.get("time_stamping"));
        }
        if (mapServerObj.containsKey("slice")) {
            this.slice = new ActionConfigsliceDTO((Map<String, Object>) mapServerObj.get("slice"));
        }
        if (mapServerObj.containsKey("remove_tunnel_header_vxlan")) {
            this.remove_tunnel_header_vxlan = new ActionConfigTunnelVxlanDTO((Map<String, Object>) mapServerObj.get("remove_tunnel_header_vxlan"));
        }
        if (mapServerObj.containsKey("remove_tunnel_header_mpls")) {
            this.remove_tunnel_header_mpls = new ActionConfigTunnelMplsDTO((Map<String, Object>) mapServerObj.get("remove_tunnel_header_mpls"));
        }
        if (mapServerObj.containsKey("remove_tunnel_header_vlan")) {
            this.remove_tunnel_header_vlan = new ActionConfigTunnelVlanDTO((Map<String, Object>) mapServerObj.get("remove_tunnel_header_vlan"));
        }
        if (mapServerObj.containsKey("remove_tunnel_header_gre")) {
            this.remove_tunnel_header_gre = new ActionConfigTunnelGreDTO((Map<String, Object>) mapServerObj.get("remove_tunnel_header_gre"));
        }
        if (mapServerObj.containsKey("gre_encapsulation")) {
            this.gre_encapsulation = new ActionConfigTunnelGreEncapsDTO((Map<String, Object>) mapServerObj.get("gre_encapsulation"));
        }
        if (mapServerObj.containsKey("desensitization")) {
            this.desensitization = new ActionConfigDesensitizeDTO((Map<String, Object>) mapServerObj.get("desensitization"));
        }
        if (mapServerObj.containsKey("refill_dmac_hash")) {
            this.refill_dmac_hash = new ActionConfigDmacDTO((Map<String, Object>) mapServerObj.get("refill_dmac_hash"));
        }
        if (mapServerObj.containsKey("sample_output")) {
            this.sample_output = new ActionConfigSampleDTO((Map<String, Object>) mapServerObj.get("sample_output"));
        }
    } */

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

    public Object toPutMap() {
        System.out.println("to map for cpu");
        Map<String, Object> map = new HashMap<>();
        if (erspan_encapsulation != null) map.put("erspan_encapsulation", erspan_encapsulation.toPutMap());
        if (add_cpu_vlan != null) map.put("add_cpu_vlan", add_cpu_vlan.toPutMap());
        if (this.add_vlan != null) map.put("add_vlan", this.add_vlan.toPutMap());
        if (add_mac_tag != null) map.put("add_mac_tag", add_mac_tag.toPutMap());
        if (add_tenant_tag != null) map.put("add_tenant_tag", add_tenant_tag.toPutMap());
        if (edit_mac != null) map.put("edit_mac", edit_mac.toPutMap());
        if (designated_strip != null) map.put("designated_strip", designated_strip.toPutMap());
        if (vxlan_encapsulation != null) map.put("vxlan_encapsulation", vxlan_encapsulation.toPutMap());
        if (time_stamping != null) map.put("time_stamping", time_stamping.toPutMap());
        if (slice != null) map.put("slice", slice.toPutMap());
        if (remove_tunnel_header_vxlan != null)
            map.put("remove_tunnel_header_vxlan", remove_tunnel_header_vxlan.toPutMap());
        if (remove_tunnel_header_mpls != null)
            map.put("remove_tunnel_header_mpls", remove_tunnel_header_mpls.toPutMap());
        if (remove_tunnel_header_vlan != null)
            map.put("remove_tunnel_header_vlan", remove_tunnel_header_vlan.toPutMap());
        if (remove_tunnel_header_gre != null) map.put("remove_tunnel_header_gre", remove_tunnel_header_gre.toPutMap());
        if (gre_encapsulation != null) map.put("gre_encapsulation", gre_encapsulation.toPutMap());
        if (desensitization != null) map.put("desensitization", desensitization.toPutMap());
        if (refill_dmac_hash != null) map.put("refill_dmac_hash", refill_dmac_hash.toPutMap());
        if (sample_output != null) map.put("sample_output", sample_output.toPutMap());
        return map;
    }
}









