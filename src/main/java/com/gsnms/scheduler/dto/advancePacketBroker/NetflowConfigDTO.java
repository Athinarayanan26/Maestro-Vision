package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.json.JSONArray;
import org.springframework.data.annotation.Id;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor


public class NetflowConfigDTO {

	@Id
	private String id;

	@ArangoId
	private String arangoId;

	private int version;
	private int netflowEnable;
	private int netflowPacketEnable;
	private String ingressInterface;
	private String netflowSampleMode;
	private int netflowSampleRateInterval;
	private int repotDataCnt;
	private int repotDataMinutes;
	private List<String> srcIp;
	private List<String> dstIpList;
	private int srcPort;
	private int dstPort;
	private List<String> smac;
	private int mode;
	private List<String> dmacList;
	private int netflowDataTimeout;
	private int netflowDelayTimeout;
	private int netflowTemplateTimeout;

	public NetflowConfigDTO(JSONObject netflowConfigObj) {
	}

	public NetflowConfigDTO getNetflowConfigDTO (JSONObject netflowConfigObj) {
		NetflowConfigDTO netflowconfig = new NetflowConfigDTO();
		netflowconfig.version = netflowConfigObj.optInt("version", 0);
		netflowconfig.netflowEnable = netflowConfigObj.optInt("netflow_enable", 0);
		netflowconfig.netflowPacketEnable = netflowConfigObj.optInt("netflow_packet_enable", 0);
		netflowconfig.ingressInterface = netflowConfigObj.optString("ingress_interface", "");
		netflowconfig.netflowSampleMode = netflowConfigObj.optString("netflow_sample_mode", "None");
		netflowconfig.netflowSampleRateInterval = netflowConfigObj.optInt("netflow_sample_rate_interval", 0);
		netflowconfig.repotDataCnt = netflowConfigObj.optInt("repot_data_cnt", 16384);
		netflowconfig.repotDataMinutes = netflowConfigObj.optInt("repot_data_minutes", 1);
		netflowconfig.srcIp = jsonArrayToStringList(netflowConfigObj.optJSONArray("src_ip"));
		netflowconfig.dstIpList = jsonArrayToStringList(netflowConfigObj.optJSONArray("dst_ip_list"));
		netflowconfig.srcPort = netflowConfigObj.optInt("src_port", 0);
		netflowconfig.dstPort = netflowConfigObj.optInt("dst_port", 0);
		netflowconfig.smac = jsonArrayToStringList(netflowConfigObj.optJSONArray("smac"));
		netflowconfig.mode = netflowConfigObj.optInt("mode", 0);
		netflowconfig.dmacList = jsonArrayToStringList(netflowConfigObj.optJSONArray("dmac_list"));
		netflowconfig.netflowDataTimeout = netflowConfigObj.optInt("netflow_data_timeout", 0);
		netflowconfig.netflowDelayTimeout = netflowConfigObj.optInt("netflow_delay_timeout", 0);
		netflowconfig.netflowTemplateTimeout = netflowConfigObj.optInt("netflow_template_timeout", 0);
		return netflowconfig;
	}

	private List<String> jsonArrayToStringList(JSONArray jsonArray) {
		return jsonArray != null ? IntStream.range(0, jsonArray.length())
				.mapToObj(jsonArray::optString)
				.collect(Collectors.toList()) : null;
	}
}