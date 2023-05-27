package com.gsnms.scheduler.dto;

import org.json.JSONObject;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PIUResponseDTO {
	
	private String name;

	private Boolean adminStatus;

	private String berPeriod;

	private String ch1Frequency;

	private String netifyLoopbackType;

	private String modulationFormat;

	private String outputPower;

	private String prbsType;

	private Boolean pulseShaping;

	private Boolean txDisable;

	private String txLaserFrequency;

	private Object hostIf;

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

	public PIUResponseDTO(JSONObject module) {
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
		if (module.has("network-interface") && module.getJSONObject("network-interface").has("state")) {
			JSONObject networkInterfaceStateObj = module.getJSONObject("network-interface").getJSONObject("state");
			this.berPeriod = networkInterfaceStateObj.has("ber-period") ? networkInterfaceStateObj.get("ber-period").toString() : "";
			this.ch1Frequency = networkInterfaceStateObj.has("ch1-freq") ? networkInterfaceStateObj.get("ch1-freq").toString() : "";
			this.netifyLoopbackType = networkInterfaceStateObj.has("loopback-type") ?  networkInterfaceStateObj.get("loopback-type").toString() : "";
			this.modulationFormat = networkInterfaceStateObj.has("modulation-format") ? networkInterfaceStateObj.get("modulation-format").toString() : "";
			this.outputPower = networkInterfaceStateObj.has("output-power") ? networkInterfaceStateObj.get("output-power").toString() : "";
			this.prbsType = networkInterfaceStateObj.has("prbs-type") ? networkInterfaceStateObj.get("prbs-type").toString() : "";
			this.pulseShaping = networkInterfaceStateObj.has("pulse-shaping-tx") ? networkInterfaceStateObj.get("pulse-shaping-tx").toString()
					.equalsIgnoreCase("true") ? true : false : false;
			this.txDisable = networkInterfaceStateObj.has("tx-dis") ? networkInterfaceStateObj.get("tx-dis").toString().equalsIgnoreCase("true") ? true
					: false : false;
			this.txLaserFrequency = networkInterfaceStateObj.has("tx-laser-freq") ? networkInterfaceStateObj.get("tx-laser-freq").toString() : "";
		}
		this.hostIf = module.getJSONArray("host-interface").toList();
	}

}
