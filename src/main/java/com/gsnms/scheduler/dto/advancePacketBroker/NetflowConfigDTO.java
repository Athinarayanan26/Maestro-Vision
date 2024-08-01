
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

	public Object NetflowConfig(JSONObject jsonObject) {
		NetflowConfigDTO netflowconfig = new NetflowConfigDTO();
		netflowconfig.version = jsonObject.optInt("version", 0);
		netflowconfig.netflowEnable = jsonObject.optInt("netflow_enable", 0);
		netflowconfig.netflowPacketEnable = jsonObject.optInt("netflow_packet_enable", 0);
		netflowconfig.ingressInterface = jsonObject.optString("ingress_interface", "X1");
		netflowconfig.netflowSampleMode = jsonObject.optString("netflow_sample_mode", "None");
		netflowconfig.netflowSampleRateInterval = jsonObject.optInt("netflow_sample_rate_interval", 0);
		netflowconfig.repotDataCnt = jsonObject.optInt("repot_data_cnt", 16384);
		netflowconfig.repotDataMinutes = jsonObject.optInt("repot_data_minutes", 1);
		netflowconfig.srcIp = jsonArrayToStringList(jsonObject.optJSONArray("src_ip"));
		netflowconfig.dstIpList = jsonArrayToStringList(jsonObject.optJSONArray("dst_ip_list"));
		netflowconfig.srcPort = jsonObject.optInt("src_port", 0);
		netflowconfig.dstPort = jsonObject.optInt("dst_port", 0);
		netflowconfig.smac = jsonArrayToStringList(jsonObject.optJSONArray("smac"));
		netflowconfig.mode = jsonObject.optInt("mode", 0);
		netflowconfig.dmacList = jsonArrayToStringList(jsonObject.optJSONArray("dmac_list"));
		netflowconfig.netflowDataTimeout = jsonObject.optInt("netflow_data_timeout", 0);
		netflowconfig.netflowDelayTimeout = jsonObject.optInt("netflow_delay_timeout", 0);
		netflowconfig.netflowTemplateTimeout = jsonObject.optInt("netflow_template_timeout", 0);
		return netflowconfig;
	}

    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
            .mapToObj(jsonArray::optString)
            .collect(Collectors.toList()) : null;
    }
}