package com.gsnms.scheduler.entity.advancePacketBroker;

import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceSystemInfoEntity {

    private String base_mac_address;
    private String board_2_version;
    private String country_code;
    private String cpu_type;
    private String device_type;
    private String device_version;
    private String diag_version;
    private String host_name;
    private String label_revision;
    private String mac_addresses;
    private String main_board_version;
    private String manufacture_date;
    private String manufacturer;
    private String onie_version;
    private String part_number;
    private String platform;
    private String platform_name;
    private String product_name;
    private String release_version;
    private String serial_number;
    private String service_tag;
    private String sf_version;
    private String switch_vendor;
    private String system_mode;
    private String vendor_name;


}
