package com.gsnms.server.service.device;

import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.model.Device;

import java.io.IOException;
import java.util.List;

public interface DeviceService {

    void syncDevices() throws IOException;

    List<Device> saveDevices(DeviceDTO deviceDTO) throws IOException;

    List<Device> fetchDevices();

}