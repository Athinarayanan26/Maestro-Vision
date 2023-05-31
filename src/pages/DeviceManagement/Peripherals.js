import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { BasicLineCharts } from "../Charts/LineCharts";
import { LineColumnArea } from "../Charts/MixedCharts";
import { MarketplaceChart } from "../Charts/MarketLineCharts";
import {
  getDeviceProcessInfoAction,
  getDeviceSystemInfoAction,
} from "../../store/DevicesList/action";
import { useParams } from "react-router-dom";
import FilterJSON from "../../common/FilterJSON";
import moment from "moment";
import { SearchTable } from "../Table/GridTablesData";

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
  const devicesystemdata = useSelector(
    (state) => state.DevicesListData.devicesystemdata
  );
  console.log(deviceprocessdata);
  const MINUTE_MS = 30000;
  useEffect(() => {
    dispatch(getDeviceSystemInfoAction(deviceIpAddress));
    dispatch(getDeviceProcessInfoAction(deviceIpAddress, parseInt(streamHour)));
    setInterval(() => {
      dispatch(getDeviceProcessInfoAction(deviceIpAddress, parseInt(streamHour)));
    }, MINUTE_MS);
  }, [dispatch]);

  const thermalLivedata = [];
  const cpuLivedata = [];
  const memoryLivedata = [];
  const fanLivedata = [];
  const transceiverLivedata = [];

  const PSULivedata = [];

  const infoLiveLabels = [];

  console.log(devicesystemdata)
if(devicesystemdata != undefined){
Object.values(devicesystemdata["psuList"]).map((psuvalue,index)=>{
  console.log(psuvalue)
            PSULivedata.push({
            name: psuvalue["state"]["description"],
            model: psuvalue["psu"]["state"]["model"],
            serial: psuvalue["psu"]["state"]["serial"],
            inputpower: psuvalue["psu"]["state"]["input-power"],
            psustate: psuvalue["psu"]["state"]["psu-state"],
            inputcurrent: psuvalue["psu"]["state"]["input-current"],
            inputvoltage: psuvalue["psu"]["state"]["input-voltage"],
            outputpower: psuvalue["psu"]["state"]["output-power"],
            outputcurrent: psuvalue["psu"]["state"]["output-current"],
            outputvoltage: psuvalue["psu"]["state"]["output-voltage"],
          });
})

Object.values(devicesystemdata["transceiverList"]).map((trensvalue,index)=>{
            transceiverLivedata.push({
            id: index,
            name: trensvalue["name"],
            rxpower1: trensvalue["transceiver"]["state"]["rx-power1"],
            power4: trensvalue["transceiver"]["state"]["tx-power4"],
            module: trensvalue["transceiver"]["state"]["sff-module-type"],
            power3: trensvalue["transceiver"]["state"]["rx-power3"],
            factor: trensvalue["transceiver"]["state"]["form-factor"],
            power2: trensvalue["transceiver"]["state"]["rx-power2"],
            power4: trensvalue["transceiver"]["state"]["rx-power4"],
            power2: trensvalue["transceiver"]["state"]["tx-power2"],
            power3: trensvalue["transceiver"]["state"]["tx-power3"],
            power1: trensvalue["transceiver"]["state"]["tx-power1"],
            los1: trensvalue["transceiver"]["state"]["rx-los1"],
            los2: trensvalue["transceiver"]["state"]["rx-los2"],
            los3: trensvalue["transceiver"]["state"]["rx-los3"],
            los4: trensvalue["transceiver"]["state"]["rx-los4"],
            serial: trensvalue["transceiver"]["state"]["serial"],
            vendor: trensvalue["transceiver"]["state"]["vendor"],
            model: trensvalue["transceiver"]["state"]["model"],
            presence: trensvalue["transceiver"]["state"]["presence"],
          });
})
}










  if (deviceprocessdata != undefined) {
    const totaldevicecount = deviceprocessdata.length;
    Object.values(deviceprocessdata).map((value, index) => {
      infoLiveLabels.push(moment(value["timestamp"]).format("MM:SS"));
      console.log(infoLiveLabels)
      console.log(value["timestamp"])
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
        if (cpuvalue == "used") {
          cpuLivedata.push({
            name: cpuvalue,
            data: value["cpuInfo"][cpuvalue],
          });
        }
      });
      // Memory Info
      Object.keys(value["memoryInfo"]).map((memoryvalue, index) => {
        memoryLivedata.push({
          name: memoryvalue,
          data: value["memoryInfo"][memoryvalue],
        });
      });
      // FAN Info
      Object.values(value["fanList"]).map((fanvalue, index) => {
        console.log(fanvalue);
        fanLivedata.push({
          name: fanvalue["state"]["description"],
          data: fanvalue["fan"]["state"]["percentage"].toString(),
        });
      });
      // PSU info
      // if (totaldevicecount == index + 1) {
      //   Object.values(value["psuList"]).map((psuvalue, index) => {
      //     PSULivedata.push({
      //       name: psuvalue["state"]["description"],
      //       model: psuvalue["psu"]["state"]["model"],
      //       serial: psuvalue["psu"]["state"]["serial"],
      //       inputpower: psuvalue["psu"]["state"]["input-power"],
      //       psustate: psuvalue["psu"]["state"]["psu-state"],
      //       inputcurrent: psuvalue["psu"]["state"]["input-current"],
      //       inputvoltage: psuvalue["psu"]["state"]["input-voltage"],
      //       outputpower: psuvalue["psu"]["state"]["output-power"],
      //       outputcurrent: psuvalue["psu"]["state"]["output-current"],
      //       outputvoltage: psuvalue["psu"]["state"]["output-voltage"],
      //     });
      //   });
      // }

      //Transceiver transceiverList

      // if (totaldevicecount == index + 1) {
      //   Object.values(value["transceiverList"]).map((trensvalue, index) => {
      //     console.log(trensvalue["name"]);
      //     console.log(trensvalue["transceiver"]["state"]["rx-power1"]);
      //     transceiverLivedata.push({
      //       id: index,
      //       name: trensvalue["name"],
      //       rxpower1: trensvalue["transceiver"]["state"]["rx-power1"],
      //       power4: trensvalue["transceiver"]["state"]["tx-power4"],
      //       module: trensvalue["transceiver"]["state"]["sff-module-type"],
      //       power3: trensvalue["transceiver"]["state"]["rx-power3"],
      //       factor: trensvalue["transceiver"]["state"]["form-factor"],
      //       power2: trensvalue["transceiver"]["state"]["rx-power2"],
      //       power4: trensvalue["transceiver"]["state"]["rx-power4"],
      //       power2: trensvalue["transceiver"]["state"]["tx-power2"],
      //       power3: trensvalue["transceiver"]["state"]["tx-power3"],
      //       power1: trensvalue["transceiver"]["state"]["tx-power1"],
      //       los1: trensvalue["transceiver"]["state"]["rx-los1"],
      //       los2: trensvalue["transceiver"]["state"]["rx-los2"],
      //       los3: trensvalue["transceiver"]["state"]["rx-los3"],
      //       los4: trensvalue["transceiver"]["state"]["rx-los4"],
      //       serial: trensvalue["transceiver"]["state"]["serial"],
      //       vendor: trensvalue["transceiver"]["state"]["vendor"],
      //       model: trensvalue["transceiver"]["state"]["model"],
      //       presence: trensvalue["transceiver"]["state"]["presence"],
      //     });
      //   });
      // }
    });
  }
  console.log(PSULivedata);
  // const transceiverlabel = [
  //   "ID",
  //   "Name",
  //   "rx-power1",
  //   "tx-power4",
  //   "sff-module-type",
  //   "rx-power3",
  //   "form-factor",
  //   "rx-power2",
  //   "rx-power4",
  //   "tx-power2",
  //   "tx-power3",
  //   "tx-power1",
  //   "rx-los1",
  //   "rx-los2",
  //   "rx-los3",
  //   "rx-los4",
  //   "serial",
  //   "vendor",
  //   "model",
  //   "presence",
  // ];

  const thermalLiveStream = FilterJSON(thermalLivedata);
  const cpuLiveStream = FilterJSON(cpuLivedata);
  const memoryLiveStream = FilterJSON(memoryLivedata);
  const fanLiveStream = FilterJSON(fanLivedata);

  console.log(transceiverLivedata);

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
    console.log(streamHour);
    dispatch(getDeviceProcessInfoAction(deviceIpAddress, streamHour));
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

  const animals = [
    {
      type: "cat",
      age: 3,
    },
    {
      type: "dog",
      age: 2,
    },
  ];

  return (
    <>
      <Container fluid>
        <Row>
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
                        <th scope="col">IN Power</th>
                        <th scope="col">IN Current</th>
                        <th scope="col">IN Vol</th>
                        <th scope="col">O/P Vol</th>
                        <th scope="col">O/P Current</th>
                        <th scope="col">O/P Power</th>
                        <th scope="col">PSU State</th>
                      </tr>
                    </thead>
                    <tbody>
                      <>
                        {PSULivedata.map((item, index) => (
                          <tr key={index}>
                            <td>{index}</td>
                            <td>{item.name}</td>
                            <td>{item.model}</td>
                            <td>{item.serial}</td>
                            <td>{item.inputpower}</td>
                            <td>{item.inputcurrent}</td>
                            <td>{item.inputvoltage}</td>
                            <td>{item.outputpower}</td>
                            <td>{item.outputcurrent}</td>
                            <td>{item.outputvoltage}</td>
                            <td>
                              <span className="badge bg-success">
                                {item.psustate}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </>
                      {/*   {PSULivedata.map((item, index) => {
                        <tr key={index}>
                          <td className="fw-medium">index:</td>
                          <td>{PSULivedata[keys]}</td>
                               <td>{PSULivedata[keys]["model"]}</td>
                              <td>{PSULivedata[keys]["serial"]}</td>
                              <td>{PSULivedata[keys]["outputvoltage"]}</td>
                              <td>{PSULivedata[keys]["outputcurrent"]}</td>
                              <td>{PSULivedata[keys]["outputpower"]}</td>
                              <td>{PSULivedata[keys]["inputvoltage"]}</td>
                              <td>{PSULivedata[keys]["inputcurrent"]}</td>
                              <td>{PSULivedata[keys]["inputpower"]}</td>
                              <td>
                                <span className="badge bg-success">
                                  {PSULivedata[keys]["psustate"]}
                                </span>
                              </td>
                        </tr>;
                      })} */}
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Transceiver</h4>
              </CardHeader>
              <CardBody>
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
                      <>
                        {transceiverLivedata.map((item, index) => (
                          <tr key={index}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.rxpower1 ? item.rxpower1 : ""}</td>
                            <td>{item.power4 ? item.power4 : ""}</td>
                            <td>{item.module ? item.module : ""}</td>
                            <td>{item.power3 ? item.power3 : ""}</td>
                            <td>{item.factor ? item.factor : ""}</td>
                            <td>{item.power2 ? item.power2 : ""}</td>
                            <td>{item.power1 ? item.power1 : ""}</td>
                            <td>{item.los1 ? item.los1 : ""}</td>
                            <td>{item.los2 ? item.los2 : ""}</td>
                            <td>{item.los3 ? item.los3 : ""}</td>
                            <td>{item.los4 ? item.los4 : ""}</td>
                            <td>{item.serial ? item.serial : ""}</td>
                            <td>{item.vendor ? item.vendor : ""}</td>
                            <td>{item.model ? item.model : ""}</td>
                            <td>{item.presence ? item.presence : ""}</td>
                          </tr>
                        ))}
                      </>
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
          <Col
            lg={12}
            className="align-self-end  text-right"
            style={{ textAlign: "right !important" }}
          >
            <div
              class="btn-group text-right float-right"
              role="group"
              aria-label="Basic radio toggle button group"
              onChange={selectStreamTime}
              style={{ textAlign: "right !important" }}
            >
              <input
                type="radio"
                class="btn-check"
                name="streamHour"
                id="btnradio_1"
                value="1"
                checked={streamHour === "1"}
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
                <MarketplaceChart
                  data={cpuLiveStream}
                  label={infoLiveLabels}
                  title="CPU Used (%)"
                  dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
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
                <MarketplaceChart
                  data={memoryLiveStream}
                  label={infoLiveLabels}
                  title="Memory Used (GB)"
                  dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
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
                <MarketplaceChart
                  data={fanLiveStream}
                  label={infoLiveLabels}
                  title="FAN Usage (%)"
                  dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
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
                    label={infoLiveLabels}
                    title="Temperature"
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
