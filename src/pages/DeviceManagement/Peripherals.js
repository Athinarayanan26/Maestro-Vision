import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { BasicLineCharts } from "../Charts/LineCharts";
import { LineColumnArea } from "../Charts/MixedCharts";
import { MarketplaceChart } from "../Charts/MarketLineCharts";
import { getDeviceProcessInfoAction } from "../../store/DevicesList/action";
import { useParams } from "react-router-dom";

import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Row,
  Table,
} from "reactstrap";

const Peripherals = (props) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [streamHour, setStreamHour] = useState("1");
  const deviceprocessdata = useSelector(
    (state) => state.DevicesListData.deviceprocessdata
  );

  const MINUTE_MS = 30000;
  useEffect(() => {
    getDeviceProcessInfoAction(deviceIpAddress, parseInt(streamHour));
    setInterval(() => {
      dispatch(
        getDeviceProcessInfoAction(deviceIpAddress, parseInt(streamHour))
      );
    }, MINUTE_MS);
  }, [dispatch]);

  const filterJSONLivedata = (inputval) => {
    var output = [];
    if (inputval != undefined) {
      inputval.forEach(function (item) {
        var existing = output.filter(function (v, i) {
          return v.name == item.name;
        });
        if (existing.length) {
          var existingIndex = output.indexOf(existing[0]);
          output[existingIndex].data = output[existingIndex].data.concat(
            item.data
          );
        } else {
          if (typeof item.data == "string") item.data = [item.data];
          output.push(item);
        }
      });
    }
    return output;
  };

  const thermalLivedata = [];
  const cpuLivedata = [];
  if (deviceprocessdata != undefined) {
    Object.values(deviceprocessdata).map((value, index) => {
      thermalLivedata.push({
        name: "warning",
        data: value["thermalSensorList"][0]["thermal"]["state"]["thresholds"][
          "warning"
        ].toString(),
      });
      thermalLivedata.push({
        name: "error",
        data: value["thermalSensorList"][0]["thermal"]["state"]["thresholds"][
          "error"
        ].toString(),
      });
      thermalLivedata.push({
        name: "shutdown",
        data: value["thermalSensorList"][0]["thermal"]["state"]["thresholds"][
          "shutdown"
        ].toString(),
      });

      Object.values(value["thermalSensorList"]).map((values, index) => {
        thermalLivedata.push({
          name: values["state"]["description"],
          data: values["thermal"]["state"]["temperature"].toString(),
        });
      });
      // CPU Info
      Object.keys(value["cpuInfo"]).map((cpuvalue, index) => {
        //console.log(cpuvalue);
        if (cpuvalue == "used") {
          cpuLivedata.push({
            name: cpuvalue,
            data: value["cpuInfo"][cpuvalue],
          });
        }
      });
    });
  }

  const thermalLiveStream = filterJSONLivedata(thermalLivedata);
  const cpuLiveStream = filterJSONLivedata(cpuLivedata);

  console.log(cpuLiveStream);

  // Thermal output
  // var output = [];
  // if (thermalLivedata != undefined) {
  //   thermalLivedata.forEach(function (item) {
  //     var existing = output.filter(function (v, i) {
  //       return v.name == item.name;
  //     });
  //     if (existing.length) {
  //       var existingIndex = output.indexOf(existing[0]);
  //       output[existingIndex].data = output[existingIndex].data.concat(
  //         item.data
  //       );
  //     } else {
  //       if (typeof item.data == "string") item.data = [item.data];
  //       output.push(item);
  //     }
  //   });
  // }

  const selectStreamTime = (event) => {
    setStreamHour(event.target.value);
    console.log(event.target.value);
  };

  // Thermal Usage
  const allMarketplaceData = [
    {
      name: "Artwork",
      data: [10, 41, 35, 51, 49, 62, 69, 91, 148],
    },
    {
      name: "Auction",
      data: [40, 120, 83, 45, 31, 74, 35, 34, 78],
    },
    {
      name: "Creators",
      data: [95, 35, 20, 130, 64, 22, 43, 45, 31],
    },
  ];

  // CPU Usage
  const cpu_usage = [
    {
      name: "CPU Usange",
      data: [40, 40, 45, 50, 50, 50, 60],
    },
  ];

  // Memory Usage

  const memory_usage = [
    {
      name: "Used",
      data: [30, 40, 30, 30, 40, 40, 40],
    },
    {
      name: "Free",
      data: [70, 60, 70, 70, 60, 60, 60],
    },
    {
      name: "Total",
      data: [100, 100, 100, 100, 100, 100, 100],
    },
  ];
  // FAN Usage

  const fan_usage = [
    {
      name: "PSU 1 - Fan 1",
      data: [30, 40, 30, 30, 40, 40, 40],
    },
    {
      name: "Chassis Fan - 1",
      data: [24, 35, 28, 24, 34, 29, 28],
    },
    {
      name: "Chassis Fan - 2",
      data: [36, 32, 37, 39, 33, 32, 38],
    },
    {
      name: "Chassis Fan - 3",
      data: [40, 42, 45, 49, 47, 42, 49],
    },
    {
      name: "Chassis Fan - 4",
      data: [52, 54, 58, 57, 53, 57, 52],
    },
  ];

  // PSU data

  const piu_data = [
    {
      name: "piu1",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
    },
    {
      name: "piu2",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
    },
    {
      name: "piu3",
      piutype: "DCO",
      cfp2presence: "PRESENT",
      status: "PRESENT",
    },
    {
      name: "piu4",
      piutype: "DCO",
      cfp2presence: "UNPLUGGED",
      status: "PRESENT",
    },
    {
      name: "piu5",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
    },
    {
      name: "piu6",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
    },
    {
      name: "piu7",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
    },
    {
      name: "piu8",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
    },
  ];

  const thermal_usage = [
    {
      name: "Warning",
      data: [45000, 45000, 45000, 45000, 45000, 45000, 45000],
    },
    {
      name: "Error",
      data: [55000, 55000, 55000, 55000, 55000, 55000, 55000],
    },
    {
      name: "Shutdown",
      data: [60000, 60000, 60000, 60000, 60000, 60000, 60000],
    },
    {
      name: "CPU Core",
      data: [28000, 26500, 27500, 27000, 22500, 20000, 27500],
    },
    {
      name: "Chassis Thermal Sensor 1",
      data: [48000, 46500, 47500, 47000, 42500, 40000, 47500],
    },
    {
      name: "Chassis Thermal Sensor 2",
      data: [38000, 36500, 37500, 37000, 32500, 30000, 37500],
    },
    {
      name: "Chassis Thermal Sensor 3",
      data: [18000, 16500, 17500, 17000, 12500, 10000, 17500],
    },
  ];

  // PSU

  const psu_value = [
    {
      name: "PSU1",
      "output-voltage": 12062,
      "output-current": 21250,
      "output-power": 256000,
      "input-voltage": 223000,
      "input-current": 1187,
      "psu-state": "PRESENT",
      "input-power": 274000,
      serial: "FSF050A01610GB",
      model: "R1CA2122A",
      status: "RUNNING",
      name: "PSU1",
    },
    {
      name: "PSU2",
      "output-voltage": 65535,
      "output-current": 65535,
      "output-power": 65535,
      "input-voltage": 65535,
      "input-current": 65535,
      "psu-state": "PRESENT",
      "input-power": 65535,
      serial: "FSF050A01610GB",
      model: "R1CA2122A",
      status: "UNPLUGGED-OR-FAILED",
    },
  ];

  return (
    <>
      <Container fluid>
        <Row>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">System Information</h4>
              </CardHeader>
              <CardBody>
                <Table className="align-middle table-nowrap mb-0">
                  <tbody>
                    <tr>
                      <td>MAC</td>
                      <td>e0:01:a6:aa:c6:94</td>
                    </tr>
                    <tr>
                      <td>Mac Range</td>
                      <td>131</td>
                    </tr>
                    <tr>
                      <td>Manufacture Date</td>
                      <td>07/28/2022 08:51:41</td>
                    </tr>
                    <tr>
                      <td>Manufacturer</td>
                      <td>Accton</td>
                    </tr>
                    <tr>
                      <td>Onie Version</td>
                      <td>2020.11.00.06</td>
                    </tr>
                    <tr>
                      <td>Part Number</td>
                      <td>FP3ZZ7624004A</td>
                    </tr>
                    <tr>
                      <td>Platform Name</td>
                      <td>x86_64-accton_as7716_24xc-r0</td>
                    </tr>
                    <tr>
                      <td>Product Name</td>
                      <td>7716-24SC-O-AC-F</td>
                    </tr>
                    <tr>
                      <td>Serial Number</td>
                      <td>771624SC2226044</td>
                    </tr>
                    <tr>
                      <td>vendor</td>
                      <td>Edgecore</td>
                    </tr>
                    <tr>
                      <td>Country Code</td>
                      <td>TW</td>
                    </tr>
                    <tr>
                      <td>Diag Version</td>
                      <td>0.0.0.23</td>
                    </tr>
                    <tr>
                      <td>Label Revision</td>
                      <td>R01D</td>
                    </tr>
                  </tbody>
                </Table>
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">PSU Information</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Name</th>
                        <th scope="col">Model</th>
                        <th scope="col">Serial</th>
                        <th scope="col">O/P Vol</th>
                        <th scope="col">O/P Current</th>
                        <th scope="col">O/P Power</th>
                        <th scope="col">IN Vol</th>
                        <th scope="col">IN Current</th>
                        <th scope="col">PSU State</th>
                        <th scope="col">IN Power</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="fw-medium">01</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>
                          <span className="badge bg-success">Confirmed</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">02</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>
                          <span className="badge bg-warning">Waiting</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">03</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>
                          <span className="badge bg-success">Confirmed</span>
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Transceiver</h4>
              </CardHeader>
              <CardBody>
                testing
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">ID</th>
                        <th scope="col">name</th>
                        <th scope="col">rx-power1</th>
                        <th scope="col">tx-power4</th>
                        <th scope="col">sff-module-type</th>
                        <th scope="col">rx-power3</th>
                        <th scope="col">form-factor</th>
                        <th scope="col">rx-power2</th>
                        <th scope="col">rx-power4</th>
                        <th scope="col">tx-power2</th>
                        <th scope="col">tx-power3</th>
                        <th scope="col">tx-power1</th>
                        <th scope="col">rx-los1</th>
                        <th scope="col">rx-los2</th>
                        <th scope="col">rx-los3</th>
                        <th scope="col">rx-los4</th>
                        <th scope="col">serial</th>
                        <th scope="col">vendor</th>
                        <th scope="col">model</th>
                        <th scope="col">presence</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="fw-medium">1</td>
                        <td>port0</td>
                        <td>-0.75</td>
                        <td>0.0</td>
                        <td>SFF_MODULE_TYPE_100G_AOC</td>
                        <td>-1.02</td>
                        <td>QSFP28</td>
                        <td>-1.01</td>
                        <td>-1.31</td>
                        <td>0.0</td>
                        <td>0.0</td>
                        <td>0.0</td>
                        <td>false</td>
                        <td>false</td>
                        <td>false</td>
                        <td>false</td>
                        <td>J11820005026</td>
                        <td>Edgecore</td>
                        <td>ET7402-100AOC-3M</td>
                        <td>
                          <span className="badge bg-success">PRESENT</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">2</td>
                        <td>port1</td>
                        <td>1.46</td>
                        <td>1.07</td>
                        <td>SFF_MODULE_TYPE_100G_BASE_LR4</td>
                        <td>1.99</td>
                        <td>QSFP28</td>
                        <td>0.78</td>
                        <td>1.69</td>
                        <td>1.93</td>
                        <td>1.55</td>
                        <td>2.28</td>
                        <td>false</td>
                        <td>false</td>
                        <td>false</td>
                        <td>false</td>
                        <td>U22AQ28</td>
                        <td>FINISAR CORP.</td>
                        <td>FTLC1154RDPL</td>
                        <td>
                          <span className="badge bg-success">PRESENT</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">3</td>
                        <td>port3</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">4</td>
                        <td>port4</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">5</td>
                        <td>port5</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">6</td>
                        <td>port6</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">7</td>
                        <td>port7</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">8</td>
                        <td>port8</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">9</td>
                        <td>port9</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">10</td>
                        <td>port10</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">11</td>
                        <td>port11</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">12</td>
                        <td>port12</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
      <Container fluid>
        <Row>
          <Col lg={12} className="align-self-end  text-right">
            <div
              class="btn-group text-right float-right"
              role="group"
              aria-label="Basic radio toggle button group"
              onChange={selectStreamTime}
              style={{ textAlign: "right" }}
            >
              <input
                type="radio"
                class="btn-check"
                name="streamHour"
                id="btnradio_1"
                value="1"
                checked={streamHour === "1"}
                defaultChecked
              />
              <label class="btn btn-sm btn-outline-success" for="btnradio_1">
                1Hr
              </label>

              <input
                type="radio"
                class="btn-check"
                name="streamHour"
                id="btnradio_2"
                value="2"
                checked={streamHour === "2"}
              />
              <label class="btn btn-sm btn-outline-success" for="btnradio_2">
                2Hr
              </label>

              <input
                type="radio"
                class="btn-check"
                name="streamHour"
                id="btnradio_3"
                value="4"
                checked={streamHour === "4"}
              />
              <label class="btn btn-sm btn-outline-success" for="btnradio_3">
                4Hr
              </label>

              <input
                type="radio"
                class="btn-check"
                name="streamHour"
                id="btnradio_4"
                value="6"
                checked={streamHour === "6"}
              />
              <label class="btn btn-sm btn-outline-success" for="btnradio_4">
                6Hr
              </label>

              <input
                type="radio"
                class="btn-check"
                name="streamHour"
                id="btnradio_5"
                value="12"
                checked={streamHour === "12"}
              />
              <label class="btn btn-sm btn-outline-success" for="btnradio_5">
                12Hr
              </label>

              <input
                type="radio"
                class="btn-check"
                name="streamHour"
                id="btnradio_6"
                value="24"
                checked={streamHour === "24"}
              />
              <label class="btn btn-sm btn-outline-success" for="btnradio_6">
                24Hr
              </label>
            </div>
          </Col>
          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">CPU Usage</h4>
              </CardHeader>
              <CardBody>
                <SplineAreaChart
                  data={cpuLiveStream}
                  dataColors='["--vz-primary", "--vz-success"]'
                />
              </CardBody>
            </Card>
          </Col>
          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Memory Usage</h4>
              </CardHeader>
              <CardBody>
                <SplineAreaChart
                  data={memory_usage}
                  dataColors='["--vz-primary", "--vz-success"]'
                />
              </CardBody>
            </Card>
          </Col>
          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">FAN Usage</h4>
              </CardHeader>
              <CardBody>
                <SplineAreaChart
                  data={fan_usage}
                  dataColors='["--vz-primary", "--vz-success"]'
                />
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Thermal</h4>
              </CardHeader>
              <CardBody>
                <div>
                  {/* <SplineAreaChart
                        data={thermal_usage}
                        dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
                      /> */}
                  <MarketplaceChart
                    data={thermalLiveStream}
                    dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
                  />
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Peripherals;
