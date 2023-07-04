package com.gsnms.scheduler.service;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.scheduler.dto.*;
import com.gsnms.scheduler.entity.DeviceProcessEntity;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.InterfaceEdgeEntity;
import com.gsnms.scheduler.entity.InterfacesEntity;
import com.gsnms.scheduler.repository.DeviceProcessInfoRepository;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.repository.InterfaceEdgeRepository;
import com.gsnms.scheduler.repository.InterfacesRepository;
import com.gsnms.scheduler.utils.AppUtils;
import com.gsnms.scheduler.utils.Constants;
import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import org.json.JSONArray;
import org.json.JSONObject;
import net.juniper.netconf.XML;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
public class OcnosDeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private InterfacesRepository interfacesRepository;

    @Autowired
    private InterfaceEdgeRepository interfaceEdgeRepository;

    @Autowired
    private DeviceProcessInfoRepository deviceProcessInfoRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(OcnosDeviceService.class);

    @Async
    public void updateOcnosDevice(DevicesEntity device) {
        NetConfRequestDTO netConfInterfaceRequestDTO = createNetconfRequest(device, AppUtils.INTERFACE_CMDTEXT);
        NetConfRequestDTO netConfLldpRequestDTO = createNetconfRequest(device, AppUtils.LLDP_CMDTEXT);
        NetConfRequestDTO netConfPlatformRequestDTO = createNetconfRequest(device, AppUtils.OCNOS_PLATFORM_CMDTEXT);
        String interfaceStr = getConfiguration(netConfInterfaceRequestDTO).toString();
        String lldpStr = getConfiguration(netConfLldpRequestDTO).toString();
        //  String platformStr = getConfiguration(netConfPlatformRequestDTO).toString();

        String platformStr = "<rpc-reply xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.0\" last-modified=\"2019-02-14T10:13:32Z\" message-id=\"2\">\n" +
                "      \n" +
                "    <data>\n" +
                "        <components xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-platform\">\n" +
                "            <component>\n" +
                "                <name>HARD-DISK</name>\n" +
                "                <state>\n" +
                "                    <memory>\n" +
                "                        <utilized>6095</utilized>\n" +
                "                        <available>27039</available>\n" +
                "                    </memory>\n" +
                "                </state>\n" +
                "                <storage>\n" +
                "                    <state>\n" +
                "                        <usage-alert-threshold>90</usage-alert-threshold>\n" +
                "                        <usage-critical-threshold>80</usage-critical-threshold>\n" +
                "                        <free-memory>20944</free-memory>\n" +
                "                        <used-memory>6095</used-memory>\n" +
                "                        <total-memory>27039</total-memory>\n" +
                "                        <revision-number>1008.0</revision-number>\n" +
                "                        <unformatted-bytes-or-sector>0</unformatted-bytes-or-sector>\n" +
                "                        <unformatted-bytes-or-track>0</unformatted-bytes-or-track>\n" +
                "                        <sector-count>62533296</sector-count>\n" +
                "                        <head-count>16</head-count>\n" +
                "                        <cylinder-count>16383</cylinder-count>\n" +
                "                        <firmware-revision>P1225CH1TS32GMSA370                </firmware-revision>\n" +
                "                        <model-number>TS32GMSA370                   </model-number>\n" +
                "                        <serial-number>F969010015          </serial-number>\n" +
                "                    </state>\n" +
                "                </storage>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>RAM</name>\n" +
                "                <state>\n" +
                "                    <memory>\n" +
                "                        <utilized>1006</utilized>\n" +
                "                        <available>16015</available>\n" +
                "                    </memory>\n" +
                "                </state>\n" +
                "                <ram>\n" +
                "                    <state>\n" +
                "                        <usage-alert-threshold>90</usage-alert-threshold>\n" +
                "                        <usage-critical-threshold>80</usage-critical-threshold>\n" +
                "                        <unit-size>1</unit-size>\n" +
                "                        <available-high-memory>0</available-high-memory>\n" +
                "                        <total-high-memory>0</total-high-memory>\n" +
                "                        <current-process-count>214</current-process-count>\n" +
                "                        <free-swap>0</free-swap>\n" +
                "                        <total-swap>0</total-swap>\n" +
                "                        <buffers>155</buffers>\n" +
                "                        <shared-memory>16</shared-memory>\n" +
                "                        <available-memory>15007</available-memory>\n" +
                "                        <used-memory>1007</used-memory>\n" +
                "                        <total-memory>16015</total-memory>\n" +
                "                    </state>\n" +
                "                </ram>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>CPU</name>\n" +
                "                <cpu>\n" +
                "                    <state>\n" +
                "                        <cpu-utilization-critical>90</cpu-utilization-critical>\n" +
                "                        <cpu-utilization-alert>50</cpu-utilization-alert>\n" +
                "                        <cpu-utilization>4.24</cpu-utilization>\n" +
                "                        <cpu-15min-critical-threshold>50</cpu-15min-critical-threshold>\n" +
                "                        <cpu-5min-critical-threshold>50</cpu-5min-critical-threshold>\n" +
                "                        <cpu-1min-critical-threshold>50</cpu-1min-critical-threshold>\n" +
                "                        <cpu-1min-alert-threshold>40</cpu-1min-alert-threshold>\n" +
                "                        <cpu-15min-load-percentage>4.66</cpu-15min-load-percentage>\n" +
                "                        <cpu-5min-load-percentage>5.58</cpu-5min-load-percentage>\n" +
                "                        <cpu-1min-load-percentage>8.13</cpu-1min-load-percentage>\n" +
                "                        <processor-count>4</processor-count>\n" +
                "                    </state>\n" +
                "                </cpu>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-1</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Present</presence>\n" +
                "                        <port-no>1</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>off</recieve-loss-status>\n" +
                "                            <transmit-status>on</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-2</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>2</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-3</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>3</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-4</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>4</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>on</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-5</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>5</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-6</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>6</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-7</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>7</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-8</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>8</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-9</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>9</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-10</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>10</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-11</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>11</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-12</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>12</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-13</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>13</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-14</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>14</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-15</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>15</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-16</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>16</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-17</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>17</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-18</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>18</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-19</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>19</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-20</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>20</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-21</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>21</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-22</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>22</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-23</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>23</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-24</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>24</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-25</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>25</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-26</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>26</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-27</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>27</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-28</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>28</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-29</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>29</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-30</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>30</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-31</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>31</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-32</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>32</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-33</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>33</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-34</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>34</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-35</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>35</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-36</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>36</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-37</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>37</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-38</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>38</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-39</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>39</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-40</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>40</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-41</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>41</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-42</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>42</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-43</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>43</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-44</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>44</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-45</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>45</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-46</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>46</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-47</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Present</presence>\n" +
                "                        <port-no>47</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>on</recieve-loss-status>\n" +
                "                            <transmit-status>on</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>SFP-48</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>48</port-no>\n" +
                "                    </state>\n" +
                "                    <sfp>\n" +
                "                        <state>\n" +
                "                            <recieve-loss-status>NA</recieve-loss-status>\n" +
                "                            <transmit-status>off</transmit-status>\n" +
                "                        </state>\n" +
                "                    </sfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>QSFP-49</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>49</port-no>\n" +
                "                    </state>\n" +
                "                    <qsfp>\n" +
                "                        <state>\n" +
                "                            <lane4-recieve-loss>off</lane4-recieve-loss>\n" +
                "                            <lane4-transmission-loss>off</lane4-transmission-loss>\n" +
                "                            <lane4-transmission>off</lane4-transmission>\n" +
                "                            <lane3-recieve-loss>off</lane3-recieve-loss>\n" +
                "                            <lane3-transmission-loss>off</lane3-transmission-loss>\n" +
                "                            <lane3-transmission>off</lane3-transmission>\n" +
                "                            <lane2-recieve-loss>off</lane2-recieve-loss>\n" +
                "                            <lane2-transmission-loss>off</lane2-transmission-loss>\n" +
                "                            <lane2-transmisssion>off</lane2-transmisssion>\n" +
                "                            <lane1-recieve-loss>off</lane1-recieve-loss>\n" +
                "                            <lane1-transmission-loss>off</lane1-transmission-loss>\n" +
                "                            <lane1-transmission>off</lane1-transmission>\n" +
                "                            <power>Low</power>\n" +
                "                            <reset-status>Reset</reset-status>\n" +
                "                        </state>\n" +
                "                    </qsfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>QSFP-50</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>50</port-no>\n" +
                "                    </state>\n" +
                "                    <qsfp>\n" +
                "                        <state>\n" +
                "                            <lane4-recieve-loss>off</lane4-recieve-loss>\n" +
                "                            <lane4-transmission-loss>off</lane4-transmission-loss>\n" +
                "                            <lane4-transmission>off</lane4-transmission>\n" +
                "                            <lane3-recieve-loss>off</lane3-recieve-loss>\n" +
                "                            <lane3-transmission-loss>off</lane3-transmission-loss>\n" +
                "                            <lane3-transmission>off</lane3-transmission>\n" +
                "                            <lane2-recieve-loss>off</lane2-recieve-loss>\n" +
                "                            <lane2-transmission-loss>off</lane2-transmission-loss>\n" +
                "                            <lane2-transmisssion>off</lane2-transmisssion>\n" +
                "                            <lane1-recieve-loss>off</lane1-recieve-loss>\n" +
                "                            <lane1-transmission-loss>off</lane1-transmission-loss>\n" +
                "                            <lane1-transmission>off</lane1-transmission>\n" +
                "                            <power>Low</power>\n" +
                "                            <reset-status>Reset</reset-status>\n" +
                "                        </state>\n" +
                "                    </qsfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>QSFP-51</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>51</port-no>\n" +
                "                    </state>\n" +
                "                    <qsfp>\n" +
                "                        <state>\n" +
                "                            <lane4-recieve-loss>off</lane4-recieve-loss>\n" +
                "                            <lane4-transmission-loss>off</lane4-transmission-loss>\n" +
                "                            <lane4-transmission>off</lane4-transmission>\n" +
                "                            <lane3-recieve-loss>off</lane3-recieve-loss>\n" +
                "                            <lane3-transmission-loss>off</lane3-transmission-loss>\n" +
                "                            <lane3-transmission>off</lane3-transmission>\n" +
                "                            <lane2-recieve-loss>off</lane2-recieve-loss>\n" +
                "                            <lane2-transmission-loss>off</lane2-transmission-loss>\n" +
                "                            <lane2-transmisssion>off</lane2-transmisssion>\n" +
                "                            <lane1-recieve-loss>off</lane1-recieve-loss>\n" +
                "                            <lane1-transmission-loss>off</lane1-transmission-loss>\n" +
                "                            <lane1-transmission>off</lane1-transmission>\n" +
                "                            <power>Low</power>\n" +
                "                            <reset-status>Reset</reset-status>\n" +
                "                        </state>\n" +
                "                    </qsfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>QSFP-52</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>52</port-no>\n" +
                "                    </state>\n" +
                "                    <qsfp>\n" +
                "                        <state>\n" +
                "                            <lane4-recieve-loss>off</lane4-recieve-loss>\n" +
                "                            <lane4-transmission-loss>off</lane4-transmission-loss>\n" +
                "                            <lane4-transmission>off</lane4-transmission>\n" +
                "                            <lane3-recieve-loss>off</lane3-recieve-loss>\n" +
                "                            <lane3-transmission-loss>off</lane3-transmission-loss>\n" +
                "                            <lane3-transmission>off</lane3-transmission>\n" +
                "                            <lane2-recieve-loss>off</lane2-recieve-loss>\n" +
                "                            <lane2-transmission-loss>off</lane2-transmission-loss>\n" +
                "                            <lane2-transmisssion>off</lane2-transmisssion>\n" +
                "                            <lane1-recieve-loss>off</lane1-recieve-loss>\n" +
                "                            <lane1-transmission-loss>off</lane1-transmission-loss>\n" +
                "                            <lane1-transmission>off</lane1-transmission>\n" +
                "                            <power>Low</power>\n" +
                "                            <reset-status>Reset</reset-status>\n" +
                "                        </state>\n" +
                "                    </qsfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>QSFP-53</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>53</port-no>\n" +
                "                    </state>\n" +
                "                    <qsfp>\n" +
                "                        <state>\n" +
                "                            <lane4-recieve-loss>off</lane4-recieve-loss>\n" +
                "                            <lane4-transmission-loss>off</lane4-transmission-loss>\n" +
                "                            <lane4-transmission>off</lane4-transmission>\n" +
                "                            <lane3-recieve-loss>off</lane3-recieve-loss>\n" +
                "                            <lane3-transmission-loss>off</lane3-transmission-loss>\n" +
                "                            <lane3-transmission>off</lane3-transmission>\n" +
                "                            <lane2-recieve-loss>off</lane2-recieve-loss>\n" +
                "                            <lane2-transmission-loss>off</lane2-transmission-loss>\n" +
                "                            <lane2-transmisssion>off</lane2-transmisssion>\n" +
                "                            <lane1-recieve-loss>off</lane1-recieve-loss>\n" +
                "                            <lane1-transmission-loss>off</lane1-transmission-loss>\n" +
                "                            <lane1-transmission>off</lane1-transmission>\n" +
                "                            <power>Low</power>\n" +
                "                            <reset-status>Reset</reset-status>\n" +
                "                        </state>\n" +
                "                    </qsfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "            <component>\n" +
                "                <name>QSFP-54</name>\n" +
                "                <transceiver>\n" +
                "                    <state>\n" +
                "                        <presence>Not-Present</presence>\n" +
                "                        <port-no>54</port-no>\n" +
                "                    </state>\n" +
                "                    <qsfp>\n" +
                "                        <state>\n" +
                "                            <lane4-recieve-loss>off</lane4-recieve-loss>\n" +
                "                            <lane4-transmission-loss>off</lane4-transmission-loss>\n" +
                "                            <lane4-transmission>off</lane4-transmission>\n" +
                "                            <lane3-recieve-loss>off</lane3-recieve-loss>\n" +
                "                            <lane3-transmission-loss>off</lane3-transmission-loss>\n" +
                "                            <lane3-transmission>off</lane3-transmission>\n" +
                "                            <lane2-recieve-loss>off</lane2-recieve-loss>\n" +
                "                            <lane2-transmission-loss>off</lane2-transmission-loss>\n" +
                "                            <lane2-transmisssion>off</lane2-transmisssion>\n" +
                "                            <lane1-recieve-loss>off</lane1-recieve-loss>\n" +
                "                            <lane1-transmission-loss>off</lane1-transmission-loss>\n" +
                "                            <lane1-transmission>off</lane1-transmission>\n" +
                "                            <power>Low</power>\n" +
                "                            <reset-status>Reset</reset-status>\n" +
                "                        </state>\n" +
                "                    </qsfp>\n" +
                "                </transceiver>\n" +
                "            </component>\n" +
                "        </components>\n" +
                "         \n" +
                "  \n" +
                "    </data>\n" +
                "    \n" +
                "</rpc-reply>\n";

        JSONObject interfaceObj = org.json.XML.toJSONObject(interfaceStr);
        JSONObject lldpObj = org.json.XML.toJSONObject(lldpStr);
        JSONObject platformObj = org.json.XML.toJSONObject(platformStr);

        List<InterfaceDTO> interfaceDTOList = new ArrayList<>();

        if (interfaceObj.has("rpc-reply") && lldpObj.has("rpc-reply")) {
            JSONArray interfaceList = interfaceObj.getJSONObject("rpc-reply").getJSONObject("data")
                    .getJSONObject("interfaces").getJSONArray("interface");

            JSONArray lldpList = lldpObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("lldp")
                    .getJSONObject("interfaces").getJSONArray("interface");

            for (int i = 0; i < interfaceList.length(); i++) {
                JSONObject interfaceObj1 = interfaceList.getJSONObject(i);
                //	deviceInterfaceDTOList.add(new DeviceInterfaceDTO(interfaceObj1,device));
            }
        }

        JSONArray platformArray = new JSONArray(), componentArray = new JSONArray();
        if (platformObj.has("rpc-reply") && platformObj.getJSONObject("rpc-reply").has("data"))
            platformArray = platformObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").getJSONArray("component");

        for (int i = 0; i < platformArray.length(); i++) {
            JSONObject platformNodeObj = platformArray.getJSONObject(i);
            if (platformNodeObj.getString("name").contains("SFP") || platformNodeObj.getString("name").contains("QSFP")) {
                componentArray.put(platformNodeObj);
            }
        }

        //device.setInterfaces(interfaceDTOList);
        //device.setLldp(lldpList.toList());
        //device.setInterfaceResult(interfaceObj.toString());
        OcnosPlatformDTO ocnosPlatformDTO = new OcnosPlatformDTO(componentArray.toList());
        device.setSystemInfo(ocnosPlatformDTO);
        deviceRepository.save(device);
        LOGGER.info("Updated device: " + device.getDeviceId());

        //  updateInterfaces(lldpList, device);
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
        return Device.builder().hostName(request.getHost()).userName(request.getUser()).password(request.getPassword())
                .keyBasedAuthentication(false).strictHostKeyChecking(false).build();
    }

    private void updateInterfaces(JSONArray interfaces, DevicesEntity device) {
        List<InterfacesEntity> interfacesList = new ArrayList<>();
        List<InterfaceEdgeEntity> interfaceEdgeList = new ArrayList<>();
        InterfacesEntity interfaceFrom;
        String deviceId = device.getDeviceId();

        String macAddress = device.getDeviceId().equals("172.26.1.199") ? "0800.271d.da29" : "0800.27d2.cc0a";

        Optional<InterfacesEntity> interfacesOptional = interfacesRepository.findByDeviceIdAndDirection(macAddress, "from");
        interfaceFrom = interfacesOptional.orElseGet(InterfacesEntity::new);
        interfaceFrom.setFromLinkName(macAddress);
        interfaceFrom.setToLinkName(macAddress);
        interfaceFrom.setDeviceId(macAddress);
        interfaceFrom.setDirection("from");
        interfaceFrom.setHostname(macAddress);
        interfaceFrom.setStatus(Constants.ACTIVE);
        interfaceFrom.setOsVersion(device.getOsVersion());
        interfaceFrom.setIpAddress(deviceId);
        interfaceFrom = interfacesRepository.save(interfaceFrom);

//        interfacesList.add(interfaceFrom);

        List<InterfacesEntity> existingInterfaces = interfacesRepository.findByHostname(macAddress);

        List<InterfaceEdgeEntity> existingInterfaceEdges = interfaceEdgeRepository
                .findByFrom(interfaceFrom.getArangoId());

        for (int i = 0; i < interfaces.length(); i++) {
            JSONObject interfaceNode = interfaces.getJSONObject(i);
            JSONArray neighborsArray = new JSONArray();
            JSONObject agentObject = interfaceNode.getJSONObject("neighbors").getJSONObject("agent");
            String interfaceName = interfaces.getJSONObject(i).getString("name");
            if (agentObject.has("neighbor")) {
                Object neighbors = agentObject.get("neighbor");
                if (neighbors instanceof JSONArray) {
                    neighborsArray = (JSONArray) neighbors;
                } else {
                    neighborsArray.put(neighbors);
                }
                for (int j = 0; j < neighborsArray.length(); j++) {
                    InterfaceEdgeEntity interfaceEdge;
                    InterfacesEntity interfaceEntity;

                    JSONObject state = neighborsArray.getJSONObject(j).getJSONObject("state");

                    if (!state.isEmpty()) {

                        Optional<InterfacesEntity> interfaceOptional = interfacesRepository
                                .findByFromLinkNameAndToLinkNameAndDeviceId(
                                        interfaceName,
                                        state.get("port-description").toString(),
                                        state.getJSONObject("management-list").get("address").toString());
                        interfaceEntity = interfaceOptional.orElseGet(InterfacesEntity::new);

                        interfaceEntity.setFromLinkName(interfaceName);
                        interfaceEntity.setToLinkName(state.get("port-description").toString());
                        interfaceEntity.setDeviceId(state.getJSONObject("management-list").get("address").toString());
                        interfaceEntity.setDirection("to");
                        interfaceEntity.setHostname(macAddress);
                        interfaceEntity.setStatus(Constants.ACTIVE);
                        interfaceEntity.setOsVersion(device.getOsVersion());
                        interfaceEntity.setIpAddress(deviceId);
                        interfacesList.add(interfaceEntity);

                        Optional<InterfaceEdgeEntity> interfaceEdgeOptional = Optional.empty();
                        if (interfaceFrom.getArangoId() != null && interfaceEntity.getArangoId() != null)
                            interfaceEdgeOptional = interfaceEdgeRepository.findByFromAndTo(interfaceFrom.getArangoId(),
                                    interfaceEntity.getArangoId());
                        interfaceEdge = interfaceEdgeOptional.orElseGet(InterfaceEdgeEntity::new);

                        interfaceEdge.setFrom(interfaceFrom);
                        interfaceEdge.setTo(interfaceEntity);
                        interfaceEdge.setStatus(Constants.ACTIVE);
                        interfaceEdgeList.add(interfaceEdge);
                    }
                }
            }
        }
        if (!existingInterfaces.isEmpty() && !interfacesList.isEmpty()) {
            // Set<Interfaces> interfacesSet = new HashSet<>(interfacesList);
            existingInterfaces.removeAll(interfacesList);
            if (existingInterfaces.size() > 0) {
                existingInterfaces.forEach(existingInterface -> {
                    if (!existingInterface.getDirection().equalsIgnoreCase("from")) {
                        existingInterface.setStatus(Constants.INACTIVE);
                        interfacesList.add(existingInterface);
                    }
                });
            }
            if (existingInterfaceEdges.size() > 0) {
                existingInterfaces.forEach(existingInterface -> {
                    existingInterfaceEdges.forEach(existingInterfaceEdge -> {
                        if (existingInterface.getArangoId().equals(existingInterfaceEdge.getTo().getArangoId())) {
                            existingInterfaceEdge.setStatus(Constants.INACTIVE);
                            interfaceEdgeList.add(existingInterfaceEdge);
                        }
                    });
                });
            }
        }
        interfacesRepository.saveAll(interfacesList);
        interfaceEdgeRepository.saveAll(interfaceEdgeList);
        LOGGER.info(Constants.INTERFACE_SAVED);
    }

    @Async
    public void updateOcnosDeviceSystemProcessInfo(DevicesEntity device) {
        try {
            NetConfRequestDTO netConfPlatformRequestDTO = createNetconfRequest(device, AppUtils.OCNOS_PLATFORM_CMDTEXT);
            String platformStr = getConfiguration(netConfPlatformRequestDTO).toString();

            JSONObject platformObj = org.json.XML.toJSONObject(platformStr);

            JSONArray platformArray = new JSONArray(), transceiverList = new JSONArray();
            if (platformObj.has("rpc-reply") && platformObj.getJSONObject("rpc-reply").has("data"))
                platformArray = platformObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").getJSONArray("component");

            for (int i = 0; i < platformArray.length(); i++) {
                JSONObject platformNodeObj = platformArray.getJSONObject(i);
                if (platformNodeObj.getString("name").contains("SFP") || platformNodeObj.getString("name").contains("QSFP")) {
                    transceiverList.put(platformNodeObj);
                }
            }

            SystemProcessDTO systemInfoDTO = new SystemProcessDTO(null, null, null, null, transceiverList, null);

            DeviceProcessEntity deviceProcessEntity = new DeviceProcessEntity();
            Instant instant = Instant.now();
            deviceProcessEntity.setDeviceId(device.getDeviceId());
            deviceProcessEntity.setDeviceProcessInfo(systemInfoDTO);
            deviceProcessEntity.setTimestamp(instant);
//            deviceProcessEntity.setMemoryInfo(memoryResponseDTO);
//            deviceProcessEntity.setCpuInfo(cpuResponseDTO);
//            deviceProcessEntity.setTransponder(transponderResponseDTOList);
//            deviceProcessEntity.setCustomOidFieldList(customOidResponseDTOList);

            deviceProcessInfoRepository.save(deviceProcessEntity);
            deviceProcessInfoRepository.deleteByTimestampBefore(instant.minus(24, ChronoUnit.HOURS));
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }
}
