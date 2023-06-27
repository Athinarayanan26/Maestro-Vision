import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { BasicLineCharts } from "../Charts/LineCharts";
import { LineColumnArea } from "../Charts/MixedCharts";
import { MarketplaceChart } from "../Charts/MarketLineCharts";
import {
  deleteOidListData,
  getDeviceProcessInfoAction,
  getDeviceSystemInfoAction,
  getOidList,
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
  UncontrolledTooltip,
} from "reactstrap";
import DynamicGraph from "./dynamicgraph";

const Peripherals = (props) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const deviceosVersion = useParams().osVersion
  const [streamHour, setStreamHour] = useState("null");
  const CompareOidList = useSelector((state) => state?.DevicesListData?.OidList?.customOidFieldList?.map((item) => item.name));
  const customOidFieldList = useSelector((state) => state?.OpticalMonitor_reducer?.opticalMonitorData?.customOidFieldList);
  const OidList = useSelector((state) => state?.DevicesListData?.OidList?.customOidFieldList);
  const deviceprocessdata = useSelector((state) => state?.DevicesListData?.deviceprocessdata);



  const devicesystemdata = useSelector((state) => state?.DevicesListData?.devicesystemdata);
  const MINUTE_MS = 30000;
  useEffect(() => {
    dispatch(getDeviceSystemInfoAction(deviceIpAddress));
    // dispatch(getDeviceProcessInfoAction(deviceIpAddress, parseInt(streamHour)));

  }, [dispatch]);

  useEffect(() => {

    dispatch(
      getDeviceProcessInfoAction(deviceIpAddress, parseInt(streamHour))
    );

  }, [dispatch]);

  const infoLiveLabels = [];

  /*****  PSU LIST  *******/

  const capitalizeAndSplit = (str) => {
    const words = str.split(/(?=[A-Z])/);
    return words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  //let transformedPIUArray = [];
  let PsuSet = devicesystemdata["psuList"];
  const transformedPIUArray = [];

  PsuSet.forEach((obj) => {
    const transformedObj = obj
      ? Object.entries(obj).map(([key, value]) => ({
        label: capitalizeAndSplit(key),
        value,
      }))
      : [];

    transformedPIUArray.push(transformedObj);
  });


  /********FAN GRAPH  *********/

  const fanRPMAndNameArray = deviceprocessdata.map((data) => {
    return data.fanList.map((fan) => {
      return {
        name: fan?.name,
        rpm: fan?.rpm.toString()
      };
    });
  });

  const fanDataByFanName = fanRPMAndNameArray.reduce((result, fanList) => {
    fanList.forEach((fan) => {
      const { name, rpm } = fan;
      if (result[name]) {
        result[name].data.push(rpm);
      } else {
        result[name] = { name, data: [rpm] };
      }
    });
    return result;
  }, {});

  const fanLiveStreams = Object.values(fanDataByFanName).map((fanData) => ({
    name: fanData.name,
    data: fanData.data.map(String),
  }));

  const filteredFanLiveStream = FilterJSON(fanLiveStreams);




  const timestamps = deviceprocessdata.map((time) => time?.timestamp);
  const convertedTimestamps = timestamps.map((timestamp) =>
    moment(timestamp).format('HH:mm:ss')
  );
  infoLiveLabels.push(...convertedTimestamps);


  /********Memory Graph  *********/

  const mappedData = deviceprocessdata.map((item) => {
    const { used, total } = item.memoryInfo || { used: null, total: null };
    return {
      used,
      total
    };
  });

  const dataForFilter = Object.entries(mappedData).map(([index, { used, total }]) => ({
    name: "usage",
    data: [used !== null ? used : ""]
  }));

  const memoryLiveStream = FilterJSON(dataForFilter);

  /********CPU Graph  *********/
  const cpuData = deviceprocessdata.map((item) => {
    const { used, total } = item.cpuInfo;
    return {
      used,
      total
    };
  });

  const dataForCpuFilter = Object.entries(cpuData).map(([index, { used, total }]) => ({
    name: "usage",
    data: [used !== null ? used : ""]
  }));

  const cpuLiveStream = FilterJSON(dataForCpuFilter);


  /********thermalSensorGraph *********/

  const ThermalData = deviceprocessdata.map((data) => {
    if (data.thermalSensorList === null) {
      return []; // Return an empty array if thermalSensorList is null
    }

    return data.thermalSensorList.map((temp) => {
      return {
        name: temp?.name || "Unknown",
        temperature: temp?.temperature?.toString() || "N/A",
      };
    });
  });

  const tempDataByThermalName = ThermalData.reduce((result, tempList) => {
    tempList.forEach((temp) => {
      const { name, temperature } = temp;
      if (result[name]) {
        result[name].data.push(temperature);
      } else {
        result[name] = { name, data: [temperature] };
      }
    });
    return result;
  }, {});

  const thermalLive = Object.values(tempDataByThermalName).map((temp) => ({
    name: temp.name,
    data: temp.data.map(String),
  }));

  // Add null check for thermalLive
  const thermalLiveStream = thermalLive ? FilterJSON(thermalLive) : [];


  let transceiverList = devicesystemdata["transceiverList"];
  const transformedTransArray = [];

  if (transceiverList && Array.isArray(transceiverList)) {
    transceiverList.forEach((obj) => {
      if (obj) {
        const transformedTransObj = Object.entries(obj).map(([key, value]) => ({
          label: capitalizeAndSplit(key),
          value,
        }));
        transformedTransArray.push(transformedTransObj);
      }
    });
  }

  // Rest of your code...


  console.log("transceiverList", transformedTransArray)







  // let transformedFanArray = [];
  // const percentageArray = [];
  // let FanGraph = [];
  //FanGraph = devicesystemdata["fanList"];
  // for (let i = 0; i < FanGraph.length; i++) {
  //   const obj = FanGraph[i];
  //   const transformatFanObj = obj && obj;
  //   transformedFanArray.push({
  //     name: transformatFanObj?.name,
  //     data: transformatFanObj?.speed

  //   });
  //   const timestamps = deviceprocessdata.map((time) => time?.timestamp);
  //   const convertedTimestamps = timestamps.map((timestamp) =>
  //     moment(timestamp).format('HH:mm:ss')
  //   );
  //   infoLiveLabels.push(...convertedTimestamps);
  // }
  // switch (deviceosVersion && deviceosVersion.toLowerCase()) {
  //   case "sonic":

  //     FanGraph = devicesystemdata["fanList"];

  //     for (let i = 0; i < FanGraph.length; i++) {
  //       const obj = FanGraph[i];
  //       const transformatFanObj = obj && obj;
  //       transformedFanArray.push({
  //         name: transformatFanObj?.name,
  //         data: transformatFanObj?.speed

  //       });
  //       const timestamps = deviceprocessdata.map((time) => time?.timestamp);
  //       const convertedTimestamps = timestamps.map((timestamp) =>
  //         moment(timestamp).format('HH:mm:ss')
  //       );
  //       infoLiveLabels.push(...convertedTimestamps);
  //     }
  //     break;

  //   case "goldstone":
  //     FanGraph = deviceprocessdata.map((data) => data.fanList[0]);

  //     for (let i = 0; i < FanGraph.length; i++) {
  //       const obj = FanGraph[i];
  //       const transformatFanObj = obj && obj;
  //       const percentage = transformatFanObj?.fan?.state?.percentage;
  //       percentageArray.push(percentage !== undefined ? percentage.toString() : "");
  //       transformedFanArray.push({
  //         name: transformatFanObj?.description,
  //         data: percentageArray,
  //       });
  //       const moment = require('moment');
  //       const timestamps = deviceprocessdata.map((time) => time?.timestamp);
  //       const convertedTimestamps = timestamps.map((timestamp) =>
  //         moment(timestamp).format('HH:mm:ss')
  //       );
  //       infoLiveLabels.push(...convertedTimestamps);


  //     }

  //     break;

  //   default:
  //     // Code for the default case
  //     // ...
  //     break;
  // }
  // FanGraph = devicesystemdata["fanList"];

  // for (let i = 0; i < FanGraph.length; i++) {
  //   const obj = FanGraph[i];
  //   const transformatFanObj = obj && obj;
  //   transformedFanArray.push({
  //     name: transformatFanObj?.name,
  //     data: transformatFanObj?.speed

  //   });
  //   const timestamps = deviceprocessdata.map((time) => time?.timestamp);
  //   const convertedTimestamps = timestamps.map((timestamp) =>
  //     moment(timestamp).format('HH:mm:ss')
  //   );
  //   infoLiveLabels.push(...convertedTimestamps);
  // }









  // if (devicesystemdata != undefined) {
  //   if (devicesystemdata["psuList"] != undefined) {
  //     Object.values(devicesystemdata["psuList"])[0]?.map((psuvalue, index) => {
  //       console.log(psuvalue);
  //       PSULivedata?.push({
  //        No device Info
  //       });
  //     });
  //   }

  //   if (devicesystemdata["transceiverList"] != undefined) {
  //     Object.values(devicesystemdata["transceiverList"])[0]?.map(
  //       (trensvalue, index) => {
  //         transceiverLivedata?.push({
  //           id: index,
  //           name: trensvalue["name"],
  //           rxpower1: trensvalue["transceiver"]["state"]["rxPower1"],
  //           power4: trensvalue["transceiver"]["state"]["txPower4"],
  //           module: trensvalue["transceiver"]["state"]["sffModuleType"],
  //           power3: trensvalue["transceiver"]["state"]["rxPower3"],
  //           factor: trensvalue["transceiver"]["state"]["formFactor"],
  //           power2: trensvalue["transceiver"]["state"]["rxPower2"],
  //           power4: trensvalue["transceiver"]["state"]["rxPower4"],
  //           power2: trensvalue["transceiver"]["state"]["txPower2"],
  //           power3: trensvalue["transceiver"]["state"]["txPower3"],
  //           power1: trensvalue["transceiver"]["state"]["txPower1"],
  //           los1: trensvalue["transceiver"]["state"]["rxLos1"],
  //           los2: trensvalue["transceiver"]["state"]["rxLos2"],
  //           los3: trensvalue["transceiver"]["state"]["rxLos3"],
  //           los4: trensvalue["transceiver"]["state"]["rxLos4"],
  //           serial: trensvalue["transceiver"]["state"]["serial"],
  //           vendor: trensvalue["transceiver"]["state"]["vendor"],
  //           model: trensvalue["transceiver"]["state"]["model"],
  //           presence: trensvalue["transceiver"]["state"]["presence"],
  //         });
  //       }
  //     );
  //   }
  // }

  // console.log(transceiverLivedata);

  // if (deviceprocessdata != undefined) {
  //   const totaldevicecount = deviceprocessdata?.length;
  //   Object.values(deviceprocessdata)?.map((value, index) => {
  //     //push(moment(transponder.timestamp).format("HH:mm:ss"))
  //     infoLiveLabels?.push(moment(value["timestamp"]).format("HH:mm:ss"));
  //     console.log(infoLiveLabels);
  //     console.log(value["timestamp"]);
  //     thermalLivedata?.push({
  //       name: "warning",
  //       data:
  //         value["thermalSensorList"] != null
  //           ? value["thermalSensorList"][0]["thermal"]["state"]["thresholds"][
  //             "warning"
  //           ].toString()
  //           : "",
  //     });
  //     thermalLivedata?.push({
  //       name: "error",
  //       data:
  //         value["thermalSensorList"] != null
  //           ? value["thermalSensorList"][0]["thermal"]["state"]["thresholds"][
  //             "error"
  //           ].toString()
  //           : "",
  //     });
  //     thermalLivedata?.push({
  //       name: "shutdown",
  //       data:
  //         value["thermalSensorList"] != null
  //           ? value["thermalSensorList"][0]["thermal"]["state"]["thresholds"][
  //             "shutdown"
  //           ].toString()
  //           : "",
  //     });

  //     if (value["thermalSensorList"] != null) {
  //       Object.values(value["thermalSensorList"])?.map((values, index) => {
  //         thermalLivedata?.push({
  //           name: values["state"]["description"],
  //           data: values["thermal"]["state"]["temperature"].toString(),
  //         });
  //       });
  //     }

  //     // CPU Info
  //     if (value["cpuInfo"] != null) {
  //       Object.keys(value["cpuInfo"])?.map((cpuvalue, index) => {
  //         if (cpuvalue == "used") {
  //           cpuLivedata?.push({
  //             name: cpuvalue,
  //             data: value["cpuInfo"][cpuvalue],
  //           });
  //         }
  //       });
  //     }
  //     // Memory Info
  //     if (value["memoryInfo"] != null) {
  //       Object.keys(value["memoryInfo"])?.map((memoryvalue, index) => {
  //         memoryLivedata?.push({
  //           name: memoryvalue,
  //           data: value["memoryInfo"][memoryvalue],
  //         });
  //       });
  //     }
  //     // FAN Info
  //     if (value["fanList"] != null) {
  //       Object.values(value["fanList"])?.map((fanvalue, index) => {
  //         // console.log(fanvalue);
  //         fanLivedata?.push({
  //           name: fanvalue["state"]["description"],
  //           data: fanvalue["fan"]["state"]["percentage"].toString(),
  //         });
  //       });
  //     }
  //   });
  // }

  // const thermalLiveStream = FilterJSON(thermalLivedata);
  // const cpuLiveStream = FilterJSON(cpuLivedata);
  // const memoryLiveStream = FilterJSON(memoryLivedata);
  // const fanLiveStream = FilterJSON(fanLivedata);

  // console.log("CPU live data", cpuLiveStream);

  const selectStreamTime = (event) => {
    setStreamHour(event.target.value);
    console.log(streamHour);
    dispatch(getDeviceProcessInfoAction(deviceIpAddress, streamHour));
  };


  const handleRemoveOid = async (item) => {
    let DeletePayload = {
      deviceId: deviceIpAddress,
      oid: item.oid
    };


    try {
      await dispatch(deleteOidListData(DeletePayload));
      await dispatch(getOidList(deviceIpAddress));
    } catch (error) {
      // Handle error if needed
    } finally {
      //  setIsLoading(false);
    }
  };


  function transformObject(customOidFieldList) {
    const result = {};

    customOidFieldList?.forEach((obj) => {
      const { name, oid, value, timestamp } = obj;

      if (!result[name]) {
        result[name] = [];
      }

      result[name]?.push({ oid, value, timestamp });
    });

    return result;
  }

  const transformedObject = transformObject(customOidFieldList);

  const transponderCustomLiveStream = {};

  Object.entries(transformedObject)?.forEach(([name, values]) => {
    values?.forEach((value, index) => {
      if (!transponderCustomLiveStream[index]) {
        transponderCustomLiveStream[index] = {};
      }

      transponderCustomLiveStream[index][name] = value;
    });
  });


  let chartData = [];

  customOidFieldList?.forEach((obj) => {
    const { name, value } = obj;

    if (!chartData[name]) {
      chartData[name] = [];
    }

    chartData[name].push(value);
  });

  // Output the separated chartData

  const formattedChartData = Object.entries(chartData)?.map(([name, data]) => ({
    name,
    data
  }));

  const ComparedData = formattedChartData?.map((item) => item.name)
  const filteredList = CompareOidList?.filter(item => ComparedData?.includes(item));

  const formattedLabels = [];
  chartData?.map((chartData) =>
    formattedLabels.push(moment(chartData?.timestamp).format("HH:mm:ss"))
  );


  return (
    <>
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">PSU Information</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        {transformedPIUArray[0].map((obj, index) => (
                          <th key={index}>{obj.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {transformedPIUArray.map((innerArray, rowIndex) => (
                        <tr key={rowIndex}>
                          {innerArray.map((obj, index) => (
                            <td key={index}>{obj.value}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Transceiver Information</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    {transformedTransArray.length > 0 ? (
                      <>
                        <thead>
                          <tr>
                            {transformedTransArray[0].map((obj, index) => (
                              <th key={index}>{obj.label}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {transformedTransArray.map((innerArray, rowIndex) => (
                            <tr key={rowIndex}>
                              {innerArray.map((obj, index) => (
                                <td key={index}>{obj.value}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </>
                    ) : (
                      <caption>No Transceiver Information found</caption>
                    )}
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
                <h4 className="card-title mb-0">
                  CPU Usage <i class="ri-information-line" id="cpuUsage23"></i>
                  <UncontrolledTooltip placement="bottom" target="cpuUsage23">
                    CPU Usage Information
                  </UncontrolledTooltip>
                </h4>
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
                <h4 className="card-title mb-0">
                  Memory Usage{" "}
                  <i class="ri-information-line" id="memoryUsage23"></i>
                  <UncontrolledTooltip
                    placement="bottom"
                    target="memoryUsage23"
                  >
                    Memory Usage Information
                  </UncontrolledTooltip>
                </h4>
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
                <h4 className="card-title mb-0">
                  FAN Usage <i class="ri-information-line" id="fanUsage23"></i>
                  <UncontrolledTooltip placement="bottom" target="fanUsage23">
                    FAN Usage information
                  </UncontrolledTooltip>
                </h4>
              </CardHeader>
              <CardBody>
                <MarketplaceChart
                  data={filteredFanLiveStream}
                  label={infoLiveLabels}
                  title="Speed(Rpm)"
                  dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success","black"]'
                />


              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">
                  Thermal{" "}
                  <i class="ri-information-line" id="thermalUsage23"></i>
                  <UncontrolledTooltip
                    placement="bottom"
                    target="thermalUsage23"
                  >
                    Thermal information
                  </UncontrolledTooltip>
                </h4>
              </CardHeader>
              <CardBody>
                <div>
                  <MarketplaceChart
                    data={thermalLiveStream}
                    label={infoLiveLabels}
                    title="Temperature"
                    dataColors='["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF", "#FFA500", "#800080"]'
                  />
                </div>

              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <div className="d-flex justify-content-between">
                  <span className="card-title mb-0">
                    <strong>Custom Monitoring (using SNMP): </strong>
                    <i className="ri-information-line" id="customTooltip"></i>
                    <UncontrolledTooltip placement="right" target="customTooltip">
                      Custom Historical tracking using SNMP
                    </UncontrolledTooltip>
                  </span>
                  <DynamicGraph style={{ float: 'right' }} />
                </div>
              </CardHeader>
              <CardBody className="card-list" style={{ height: '368px', overflowY: 'scroll', msScrollbarHighlightColor: 'red' }}>
                <div className="col-12">
                  {OidList && OidList.length === 0 ? (
                    <div className="empty-message-container" style={{ marginTop: "20%" }}>
                      <p className="text-center">Custom Monitoring List is empty.</p>
                    </div>
                  ) : (
                    OidList?.map((item, index) => (
                      <div key={index} className="row">
                        <div className="col-8">
                          <h3>{item.name}</h3>
                          <p>OID: {item.oid}</p>
                        </div>
                        <div className="col-4">
                          <i
                            className="ri-delete-back-2-line"
                            style={{
                              float: 'right',
                              fontSize: '24px',
                              color: 'red'
                            }}
                            onClick={() => handleRemoveOid(item)}
                          ></i>
                        </div>
                        <hr style={{ color: "blue" }} />
                      </div>
                    ))
                  )}
                </div>

              </CardBody>
            </Card>
          </Col>
        </Row>
        <Row>
          <div className="row">
            {formattedChartData?.map((item, index) => {
              if (filteredList.includes(item?.name)) {
                return (
                  <div className="col-4" key={index}>
                    <Card className="mt-4">
                      <CardHeader style={{ color: "#0ab39c" }}>{item?.name}</CardHeader>
                      <CardBody>
                        <MarketplaceChart
                          data={[item]}
                          label={formattedLabels}
                          title={item?.name}
                          dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
                        />
                      </CardBody>
                    </Card>
                  </div>
                );
              } else {
                return null; // Exclude the item from rendering
              }
            })}
          </div>
        </Row>
      </Container>
    </>
  );
};

export default Peripherals;
