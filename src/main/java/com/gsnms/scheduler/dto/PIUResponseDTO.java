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

	public PIUResponseDTO(JSONObject module) {
		this.name = module.getString("name");
		this.adminStatus = module.getJSONObject("state").getString("admin-status").equalsIgnoreCase("up") ? true
				: false;
		this.berPeriod = module.getJSONObject("network-interface").getJSONObject("state").get("ber-period").toString();
		this.ch1Frequency = module.getJSONObject("network-interface").getJSONObject("state").get("ch1-freq").toString();
		this.netifyLoopbackType = module.getJSONObject("network-interface").getJSONObject("state").get("loopback-type").toString();
		this.modulationFormat = module.getJSONObject("network-interface").getJSONObject("state").get("modulation-format").toString();
		this.outputPower = module.getJSONObject("network-interface").getJSONObject("state").get("output-power").toString();
		this.prbsType = module.getJSONObject("network-interface").getJSONObject("state").get("prbs-type").toString();
		this.pulseShaping = module.getJSONObject("network-interface").getJSONObject("state").get("pulse-shaping-tx").toString()
				.equalsIgnoreCase("true") ? true : false;
		this.txDisable = module.getJSONObject("network-interface").getJSONObject("state").get("tx-dis").toString().equalsIgnoreCase("true") ? true
				: false;
		this.txLaserFrequency = module.getJSONObject("network-interface").getJSONObject("state").get("tx-laser-freq").toString();
		this.hostIf = module.getJSONArray("host-interface").toList();
	}

}
