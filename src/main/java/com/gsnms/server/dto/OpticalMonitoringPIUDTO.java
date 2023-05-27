package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OpticalMonitoringPIUDTO {

        private String name;

        private Boolean adminStatus;

        private String location;

        private String vendorName;

        private String vendorPartNumber;

        private String vendorSerialNumber;

        private String filmwareVersion;

        private Boolean operStatus;

        private String temp;

        private String power;

        private String numHostInterfaces;

        private String numNetworkInterfaces;

        private String libTaiVersion;

        public OpticalMonitoringPIUDTO(JSONObject module) {
            this.name = module.getString("name");
            this.adminStatus = module.getJSONObject("state").getString("admin-status").equalsIgnoreCase("up") ? true
                    : false;
            this.location = module.getJSONObject("state").getString("location");
            this.vendorName = module.getJSONObject("state").getString("vendor-name");
            this.vendorPartNumber = module.getJSONObject("state").getString("vendor-part-number");
            this.vendorSerialNumber = module.getJSONObject("state").getString("vendor-serial-number");
            this.filmwareVersion = module.getJSONObject("state").has("filmware-version") ? module.getJSONObject("state").get("filmware-version").toString() : null;
            this.operStatus = module.getJSONObject("state").getString("oper-status").equalsIgnoreCase("ready") ? true
                    : false;
            this.temp = module.getJSONObject("state").get("temp").toString();
            this.power = module.getJSONObject("state").get("power").toString();
            this.numHostInterfaces = module.getJSONObject("state").get("num-host-interfaces").toString();
            this.numNetworkInterfaces = module.getJSONObject("state").get("num-network-interfaces").toString();
            this.libTaiVersion = module.getJSONObject("state").getString("libtai-version");
        }
}
