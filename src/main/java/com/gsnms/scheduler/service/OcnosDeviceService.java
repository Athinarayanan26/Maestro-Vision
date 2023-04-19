package com.gsnms.scheduler.service;

import com.gsnms.scheduler.dto.NetConfRequestDTO;
import com.gsnms.scheduler.model.Devices;
import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import net.juniper.netconf.XML;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class OcnosDeviceService {

    @Autowired
    private RestTemplate restTemplate;

    @Async
    public void updateOcnosDevice(Devices device) {
        NetConfRequestDTO netConfRequestDTO = new NetConfRequestDTO();
        netConfRequestDTO.setHost(device.getDeviceId());
        netConfRequestDTO.setUser("ocnos");
        netConfRequestDTO.setPassword("ocnos");
        netConfRequestDTO.setCommand("EXECMD");
        netConfRequestDTO.setCommandText("<rpc>\n  <get>\n      <filter type=\"subtree\">\n          <interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-interface\">\n          </interfaces>\n\n    </filter>\n  </get>\n</rpc>");

        Object interfaceList = getConfiguration(netConfRequestDTO);

        Object lldpList = restTemplate.getForObject("https://" + device.getDeviceId() + "/restconf/data/openconfig-interfaces:interfaces",
                Object.class);
    }

    public Object getConfiguration(NetConfRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        try {

            String command = request.getCommand();
            switch(command) {
                case "EXECMD":
                    sb.append(executeThroughNetConf(request));
                    break;
                default:
                    break;
            }
        } catch (Exception ex) {
            System.out.println("Error: " + ex.getMessage());
            sb.append("Error: " + ex.getMessage());
        }
        return sb;
    }

    private String executeThroughNetConf(NetConfRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        try {
            Device device = connectDevice(request);
            device.connect();

            XML rpc_reply = device.executeRPC(request.getCommandText());

            sb.append(rpc_reply);
        } catch(Exception ex) {
            System.out.println("Error: " + ex.getMessage());
            sb.append(ex.getMessage());
        }
        return sb.toString();
    }

    private Device connectDevice(NetConfRequestDTO request) throws NetconfException {
        return Device.builder()
                .hostName(request.getHost())
                .userName(request.getUser())
                .password(request.getPassword())
                .keyBasedAuthentication(false)
                .strictHostKeyChecking(false)
                .build();
    }
}
