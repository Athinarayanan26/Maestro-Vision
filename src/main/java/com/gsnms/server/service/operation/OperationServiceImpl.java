package com.gsnms.server.service.operation;

import com.gsnms.server.dto.NetConfRequestDTO;
import com.gsnms.server.dto.OperationRequestDTO;
import com.gsnms.server.dto.XconnectResponseDTO;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.XConnectEntity;
import com.gsnms.server.repository.DeviceRepository;
import com.gsnms.server.repository.XconnectRepository;
import com.gsnms.server.utils.AppUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import net.juniper.netconf.XML;

import java.util.ArrayList;
import java.util.List;

@Service
public class OperationServiceImpl implements OperationService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private XconnectRepository xconnectRepository;

    @Override
    public ResponseEntity<String> setConnection(OperationRequestDTO operationRequestDTO) {
        DevicesEntity devicesEntity = deviceRepository.findById(operationRequestDTO.getDeviceId()).get();
        devicesEntity.setDeviceId(devicesEntity.getDeviceId());
        devicesEntity.setUsername(devicesEntity.getUsername());
        devicesEntity.setPassword(devicesEntity.getPassword());
        NetConfRequestDTO netConfInterfaceRequestDTO = createNetconfRequest(devicesEntity, createConnectRequest(operationRequestDTO));

        // create Xconnect data
        createXconnectData(operationRequestDTO);

        return ResponseEntity.ok(getConfiguration(netConfInterfaceRequestDTO).toString());
    }

    @Override
    public ResponseEntity<List<XconnectResponseDTO>> getConnection(String deviceId) {
        List<XconnectResponseDTO> xconnectResponseDTOList = new ArrayList<>();
        Iterable<XConnectEntity> xConnectEntityIterable = xconnectRepository.findByDeviceId(deviceId);
        xConnectEntityIterable.forEach(xConnectEntity -> {
            xconnectResponseDTOList.add(new XconnectResponseDTO(xConnectEntity.getDeviceId(), xConnectEntity.getNodes(), xConnectEntity.getLinks()));
        });
        return ResponseEntity.ok(xconnectResponseDTOList);
    }

    private void createXconnectData(OperationRequestDTO operationRequestDTO) {
        XConnectEntity xConnectEntity = new XConnectEntity();
        xConnectEntity.setDeviceId(operationRequestDTO.getDeviceId());
        xConnectEntity.setLinks(operationRequestDTO.getLinks());
        xConnectEntity.setNodes(operationRequestDTO.getNodes());

        xconnectRepository.save(xConnectEntity);
    }

    private String createConnectRequest(OperationRequestDTO operationRequestDTO) {
        return "<xconnect xmlns=\"http://goldstone.net/yang/goldstone-xconnect\">\n <XCON>\n <xconname>" + operationRequestDTO.getConnectionName() + "</xconname>\n <PORT1>" + operationRequestDTO.getPort1() + "</PORT1>\n <PORT2> " + operationRequestDTO.getPort2() + " </PORT2>\n <BACKUP1> " + operationRequestDTO.getBackup1() + " </BACKUP1>\n <BACKUP2> " + operationRequestDTO.getBackup2() + " </BACKUP2>\n <MODE> " + operationRequestDTO.getMode() + " </MODE>\n </XCON>\n </xconnect>";
    }

    private NetConfRequestDTO createNetconfRequest(DevicesEntity device, String cmdText) {
        NetConfRequestDTO netConfRequestDTO = new NetConfRequestDTO();
        netConfRequestDTO.setHost(device.getDeviceId());
        netConfRequestDTO.setUser(device.getUsername());
        netConfRequestDTO.setPassword(device.getPassword());
        netConfRequestDTO.setCommand(AppUtils.EXECMD);
        netConfRequestDTO.setCommandText(cmdText);
        return netConfRequestDTO;
    }

    public StringBuilder getConfiguration(NetConfRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        try {

            String command = request.getCommand();
            switch (command) {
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
        } catch (Exception ex) {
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
