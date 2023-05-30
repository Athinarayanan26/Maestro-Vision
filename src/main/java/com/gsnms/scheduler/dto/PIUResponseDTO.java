package com.gsnms.scheduler.dto;

import org.json.JSONArray;
import org.json.JSONObject;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PIUResponseDTO {
	
	private String name;

	private Boolean adminStatus;

	private String outputPower;

	private String txLaserFrequency;

	private String txFineTuneLaserFrequency;

	private String lineRate;

	private String modulationFormat;

	private String differentialEncoding;

	private String loopbackType;

	private String prbsType;

	private String ch1Frequency;

	private String index;

	private String txGridSpacing;

	private String currentOutputPower;

	private String currentPreFecBer;

	private String netIfOperStatus;

	private String operStatus;

	private String minLaserFrequency;

	private String maxLaserFrequency;

	private Object laserGridSupport;

	private String currentInputPower;

	private String currentTxLaserFrequency;

	private String currentChromaticDispersion;

	private String currentDifferentialGroupDelay;

	private String currentSnr;

	private String rxLos;

	private String unCorrectedBlockCount;

	private String berPeriod;

	private Boolean pulseShaping;

	private Boolean txDisable;

	private Object hostIf;

	private String location;

	private String vendorName;

	private String vendorPartNumber;

	private String vendorSerialNumber;

	private String filmwareVersion;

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
		this.operStatus = module.getJSONObject("state").getString("oper-status");
		this.temp = module.getJSONObject("state").get("temp").toString();
		this.power = module.getJSONObject("state").get("power").toString();
		this.numHostInterfaces = module.getJSONObject("state").get("num-host-interfaces").toString();
		this.numNetworkInterfaces = module.getJSONObject("state").get("num-network-interfaces").toString();
		this.libTaiVersion = module.getJSONObject("state").getString("libtai-version");
		if (module.has("network-interface") && module.getJSONObject("network-interface").has("state")) {
			JSONObject networkInterfaceStateObj = module.getJSONObject("network-interface").getJSONObject("state");
			this.berPeriod = networkInterfaceStateObj.has("ber-period") ? networkInterfaceStateObj.get("ber-period").toString() : "";
			this.ch1Frequency = networkInterfaceStateObj.has("ch1-freq") ? networkInterfaceStateObj.get("ch1-freq").toString() : "";
			this.loopbackType = networkInterfaceStateObj.has("loopback-type") ?  networkInterfaceStateObj.get("loopback-type").toString() : "";
			this.modulationFormat = networkInterfaceStateObj.has("modulation-format") ? networkInterfaceStateObj.get("modulation-format").toString() : "";
			this.outputPower = networkInterfaceStateObj.has("output-power") ? networkInterfaceStateObj.get("output-power").toString() : "";
			this.prbsType = networkInterfaceStateObj.has("prbs-type") ? networkInterfaceStateObj.get("prbs-type").toString() : "";
			this.pulseShaping = networkInterfaceStateObj.has("pulse-shaping-tx") ? networkInterfaceStateObj.get("pulse-shaping-tx").toString()
					.equalsIgnoreCase("true") ? true : false : false;
			this.txDisable = networkInterfaceStateObj.has("tx-dis") ? networkInterfaceStateObj.get("tx-dis").toString().equalsIgnoreCase("true") ? true
					: false : false;
			this.txLaserFrequency = networkInterfaceStateObj.has("tx-laser-freq") ? networkInterfaceStateObj.get("tx-laser-freq").toString() : "";
			this.txFineTuneLaserFrequency = networkInterfaceStateObj.has("tx-fine-tune-laser-freq") ? networkInterfaceStateObj.get("tx-fine-tune-laser-freq").toString() : "";
			this.lineRate = networkInterfaceStateObj.has("line-rate") ? networkInterfaceStateObj.get("line-rate").toString() : "";
			this.differentialEncoding = networkInterfaceStateObj.has("differential-encoding") ? networkInterfaceStateObj.get("differential-encoding").toString() : "";
			this.index = networkInterfaceStateObj.has("index") ? networkInterfaceStateObj.get("index").toString() : "";
			this.txGridSpacing = networkInterfaceStateObj.has("tx-grid-spacing") ? networkInterfaceStateObj.get("tx-grid-spacing").toString() : "";
			this.currentOutputPower = networkInterfaceStateObj.has("current-output-power") ? networkInterfaceStateObj.get("current-output-power").toString() : "";
			this.currentPreFecBer = networkInterfaceStateObj.has("current-pre-fec-ber") ? networkInterfaceStateObj.get("current-pre-fec-ber").toString() : "";
			this.netIfOperStatus = networkInterfaceStateObj.has("oper-status") ? networkInterfaceStateObj.get("oper-status").toString() : "";
			this.minLaserFrequency = networkInterfaceStateObj.has("min-laser-freq") ? networkInterfaceStateObj.get("min-laser-freq").toString() : "";
			this.maxLaserFrequency = networkInterfaceStateObj.has("max-laser-freq") ? networkInterfaceStateObj.get("max-laser-freq").toString() : "";
			this.laserGridSupport = networkInterfaceStateObj.has("laser-grid-support") ? networkInterfaceStateObj.getJSONArray("laser-grid-support").toList() : null;
			this.currentInputPower = networkInterfaceStateObj.has("current-input-power") ? networkInterfaceStateObj.get("current-input-power").toString() : "";
			this.currentTxLaserFrequency = networkInterfaceStateObj.has("current-tx-laser-freq") ? networkInterfaceStateObj.get("current-tx-laser-freq").toString() : "";
			this.currentChromaticDispersion = networkInterfaceStateObj.has("current-chromatic-dispersion") ? networkInterfaceStateObj.get("current-chromatic-dispersion").toString() : "";
			this.currentDifferentialGroupDelay = networkInterfaceStateObj.has("current-differential-group-delay") ? networkInterfaceStateObj.get("current-differential-group-delay").toString() : "";
			this.currentSnr = networkInterfaceStateObj.has("current-snr") ? networkInterfaceStateObj.get("current-snr").toString() : "";
			this.rxLos = networkInterfaceStateObj.has("rx-los") ? networkInterfaceStateObj.get("rx-los").toString() : "";
			this.unCorrectedBlockCount = networkInterfaceStateObj.has("uncorrected-block-count") ? networkInterfaceStateObj.get("uncorrected-block-count").toString() : "";
		}
		this.hostIf = module.getJSONArray("host-interface").toList();
	}
}
