package com.gsnms.server.service.xconnect;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.XConnectCoordinatesEntity;
import com.gsnms.server.entity.XConnectEntity;
import com.gsnms.server.repository.DeviceRepository;
import com.gsnms.server.repository.XConnectCoordinatesRepository;
import com.gsnms.server.repository.XconnectRepository;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import net.juniper.netconf.XML;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class OperationServiceImpl implements OperationService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private XconnectRepository xconnectRepository;

    @Autowired
    private XConnectCoordinatesRepository xConnectCoordinatesRepository;

    @Autowired
    private CommonService commonService;

    @Override
    public ResponseEntity<BaseResponseDTO> setConnection(OperationRequestDTO operationRequestDTO) {
        if (operationRequestDTO.getIsDeleted() != null && operationRequestDTO.getIsDeleted()) {
            // create Xconnect data
            createXconnectData(operationRequestDTO);
            return ResponseEntity.ok(new BaseResponseDTO("xconnect record successfully", 200));
        }

        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(operationRequestDTO.getDeviceId()).get();
        devicesEntity.setDeviceId(devicesEntity.getDeviceId());
        devicesEntity.setUsername(devicesEntity.getUsername());
        devicesEntity.setPassword(devicesEntity.getPassword());

        //create map record using netconf
        NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createConnectRequest(operationRequestDTO));

        String response = getConfiguration(netConfRequestDTO).toString();
        Integer statusCode;

        if (response.contains("error") || response.contains("Error")) {
            commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.XCONNECT_CONFIG_FAIL_DESC, AppUtils.XCONNECT_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId() + " " + operationRequestDTO.getConnectionName(), response, "400");
            statusCode = 400;
        } else {
            commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.XCONNECT_CONFIG_DESC, AppUtils.XCONNECT_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), response + " " + operationRequestDTO.getConnectionName(), "200");
            statusCode = 200;
        }

        return ResponseEntity.ok(new BaseResponseDTO(response, statusCode));
    }

    private void createXconnectCoordinates(OperationRequestDTO operationRequestDTO) {
        Optional<XConnectCoordinatesEntity> xConnectCoordinatesEntityOptional = xConnectCoordinatesRepository.findByDeviceId(operationRequestDTO.getDeviceId());

        XConnectCoordinatesEntity xConnectCoordinatesEntity = xConnectCoordinatesEntityOptional.isPresent() ? xConnectCoordinatesEntityOptional.get() : new XConnectCoordinatesEntity();

        xConnectCoordinatesEntity.setDeviceId(operationRequestDTO.getDeviceId());
        xConnectCoordinatesEntity.setLinks(operationRequestDTO.getLinks());
        xConnectCoordinatesEntity.setNodes(operationRequestDTO.getNodes());

        xConnectCoordinatesRepository.save(xConnectCoordinatesEntity);
    }

    @Override
    public ResponseEntity<List<XconnectResponseDTO>> getConnection(String deviceId) {
        List<XconnectResponseDTO> xconnectResponseDTOList = new ArrayList<>();
        Iterable<XConnectEntity> xConnectEntityIterable = xconnectRepository.findByDeviceId(deviceId);
        xConnectEntityIterable.forEach(xConnectEntity -> {
            xconnectResponseDTOList.add(new XconnectResponseDTO(xConnectEntity));
        });
        return ResponseEntity.ok(xconnectResponseDTOList);
    }

    @Override
    public ResponseEntity<BaseResponseDTO> setCoordinates(OperationRequestDTO operationRequestDTO) {
        createXconnectCoordinates(operationRequestDTO);
        return ResponseEntity.ok(new BaseResponseDTO("Given coordinates are updated successfully", 200));
    }

    @Override
    public ResponseEntity<Object> getCoordinates(String deviceId) {
        Optional<XConnectCoordinatesEntity> xConnectCoordinatesEntityOptional = xConnectCoordinatesRepository.findByDeviceId(deviceId);
        if (xConnectCoordinatesEntityOptional.isPresent()) {
            return ResponseEntity.ok(new XconnectCoordinatesResponseDTO(xConnectCoordinatesEntityOptional.get()));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Xconnect coordinates data is not found for given device", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteConnection(OperationRequestDTO operationRequestDTO) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(operationRequestDTO.getDeviceId()).get();
        devicesEntity.setDeviceId(devicesEntity.getDeviceId());
        devicesEntity.setUsername(devicesEntity.getUsername());
        devicesEntity.setPassword(devicesEntity.getPassword());

        NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, deleteConnectRequest(operationRequestDTO));

        //create map record using netconf
        String response = getConfiguration(netConfRequestDTO).toString();

        Integer statusCode;

        if (response.contains("error") || response.contains("Error")) {
            commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.XCONNECT_DELETED_FAIL_DESC, AppUtils.XCONNECT_DELETED_FAIL_ALARM_TYPE, devicesEntity.getDeviceId() + " " + operationRequestDTO.getConnectionName(), response, "400");
            statusCode = 400;
        } else {
            commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.XCONNECT_DELETED_DESC, AppUtils.XCONNECT_DELETED_ALARM_TYPE, devicesEntity.getDeviceId() + " " + operationRequestDTO.getConnectionName(), response, "200");
            statusCode = 200;
        }
        return ResponseEntity.ok(new BaseResponseDTO(response, statusCode));
    }

    private void createXconnectData(OperationRequestDTO operationRequestDTO) {
        Optional<XConnectEntity> xConnectEntityOptional = xconnectRepository.findByConnectionName(operationRequestDTO.getConnectionName());

        XConnectEntity xConnectEntity = xConnectEntityOptional.isPresent() ? xConnectEntityOptional.get() : new XConnectEntity();

        xConnectEntity.setDeviceId(operationRequestDTO.getDeviceId());
        xConnectEntity.setConnectionName(operationRequestDTO.getConnectionName());
        xConnectEntity.setPort1(operationRequestDTO.getPort1());
        xConnectEntity.setPort2(operationRequestDTO.getPort2());
        xConnectEntity.setBackup1(operationRequestDTO.getBackup1());
        xConnectEntity.setBackup2(operationRequestDTO.getBackup2());
        xConnectEntity.setMode(operationRequestDTO.getMode());

        xconnectRepository.save(xConnectEntity);
    }

    private String createConnectRequest(OperationRequestDTO operationRequestDTO) {
        String backupRequest = "";
        if (operationRequestDTO.getBackup1() != null && !operationRequestDTO.getBackup1().isBlank()) {
            backupRequest += "<BACKUP1>" + operationRequestDTO.getBackup1() + "</BACKUP1>\n";
        }
        if (operationRequestDTO.getBackup2() != null && !operationRequestDTO.getBackup2().isBlank()) {
            backupRequest += "<BACKUP2>" + operationRequestDTO.getBackup1() + "</BACKUP2>\n";
        }
        return "<rpc>\n  <edit-config>\n    <target>\n      <running/>\n    </target>\n    <config>\n <xconnect xmlns=\"http://goldstone.net/yang/goldstone-xconnect\">\n <XCON>\n <xconname>" + operationRequestDTO.getConnectionName() + "</xconname>\n <PORT1>" + operationRequestDTO.getPort1() + "</PORT1>\n <PORT2>" + operationRequestDTO.getPort2() + "</PORT2>\n " + backupRequest + "<MODE>" + operationRequestDTO.getMode() + "</MODE>\n </XCON>\n </xconnect>\n </config>\n    <default-operation>merge</default-operation>\n  </edit-config>\n</rpc>";
    }

    private String deleteConnectRequest(OperationRequestDTO operationRequestDTO) {
        return "<rpc>\n  <edit-config>\n    <target>\n      <running/>\n    </target>\n    <config>\n<xconnect xmlns=\"http://goldstone.net/yang/goldstone-xconnect\">\n <XCON xmlns:xc=\"urn:ietf:params:xml:ns:netconf:base:1.0\" xc:operation=\"delete\">\n <xconname>" + operationRequestDTO.getConnectionName() + "</xconname>\n </XCON>\n </xconnect>\n </config>\n    <default-operation>merge</default-operation>\n  </edit-config>\n</rpc>";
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
