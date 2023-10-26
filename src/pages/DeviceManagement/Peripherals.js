import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  MarketplaceChart,
  MarketplaceChartMax,
} from "../Charts/MarketLineCharts";
import {
  deleteOidListData,
  getDeviceProcessInfoAction,
  getDeviceSystemInfoAction,
  getOidList,
} from "../../store/DevicesList/action";
import { useParams } from "react-router-dom";
import FilterJSON from "../../common/FilterJSON";
import * as moment from "moment";
import FullScreenDropdown from "../../Components/Common/FullScreenDropdown";
import {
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
import { getOpticalMonitorData } from "../../store/OpticalManagement/action";

const Peripherals = () => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "DPB-NMS"
      : "DPB-EMS" + " | Peripherals";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const deviceOsVersion = useParams().osVersion;
  const [streamHour, setStreamHour] = useState("1");

  // useEffect(() => {
  //   dispatch(getDeviceSystemInfoAction(deviceIpAddress));
  //   dispatch(getOpticalMonitorData(deviceIpAddress, parseInt(streamHour)));
  //   dispatch(getDeviceProcessInfoAction(deviceIpAddress, parseInt(streamHour)));
  // }, [dispatch, deviceIpAddress, streamHour]);
  useEffect(() => {
    const fetchData = () => {
      // dispatch(getDeviceSystemInfoAction(deviceIpAddress));
      dispatch(getOpticalMonitorData(deviceIpAddress, parseInt(streamHour)));
      dispatch(
        getDeviceProcessInfoAction(deviceIpAddress, parseInt(streamHour))
      );
    };
    fetchData();
    const intervalId = setInterval(fetchData, 30000);
    return () => {
      clearInterval(intervalId);
    };
  }, [dispatch, deviceIpAddress, streamHour]);
  // const CompareOidList = useSelector((state) =>
  //   state?.DevicesListData?.OidList?.customOidFieldList?.map(
  //     (item) => item.name
  //   )
  // );
  // const CompareOidList = useSelector((state) => {
  //   const oidlistdata32 = state.DevicesListData.OidList.customOidFieldList;
  //   //const firstFiveLogs = alarmsData?.slice(0, 5);
  //   return oidlistdata32;
  // });
  // const customOidFieldList = useSelector(
  //   (state) => state?.DevicesListData?.OidList?.customOidFieldResponse
  // );
  // const customOidFieldList = useSelector((state) => {
  //   const oidlistdata11 = state.DevicesListData.OidList.customOidFieldResponse;
  //   //const firstFiveLogs = alarmsData?.slice(0, 5);
  //   return oidlistdata11;
  // });
  // const OidList = useSelector(
  //   (state) => state?.DevicesListData?.OidList?.customOidFieldList
  // );
  const OidList = useSelector((state) => {
    const oidlistdata = state.DevicesListData.OidList.customOidFieldList;
    //const firstFiveLogs = alarmsData?.slice(0, 5);
    return oidlistdata;
  });
  // const deviceprocessdata = useSelector(
  //   (state) => state?.DevicesListData?.deviceprocessdata
  // );
  const deviceprocessdata = useSelector((state) => {
    const alarmsData = state.DevicesListData.deviceprocessdata;
    //const firstFiveLogs = alarmsData?.slice(0, 5);
    return alarmsData;
  });
  // const AlarmsLogData = useSelector((state) => {
  //   const alarmsData = state.TopologyLogsData.getAlarmsData;
  //   const firstFiveLogs = alarmsData?.slice(0, 5);
  //   return firstFiveLogs;
  // });
  // const devicesystemdata = useSelector(
  //   (state) => state?.DevicesListData?.devicesystemdata
  // );
  const devicesystemdata = useSelector((state) => {
    const alarmsDataqq = state.DevicesListData.devicesystemdata;
    //const firstFiveLogs = alarmsData?.slice(0, 5);
    return alarmsDataqq;
  });

  // useEffect(() => {
  //   const fetchData = async () => {
  //     await dispatch(getDeviceSystemInfoAction(deviceIpAddress));
  //   };
  //   fetchData();
  //   const intervalId = setInterval(fetchData, 30000);
  //   return () => {
  //     clearInterval(intervalId);
  //   };
  // }, [dispatch]);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     await dispatch(
  //       getOpticalMonitorData(deviceIpAddress, parseInt(streamHour))
  //     );
  //   };
  //   fetchData();
  //   const intervalId = setInterval(fetchData, 30000);
  //   return () => {
  //     clearInterval(intervalId);
  //   };
  // }, [dispatch, deviceIpAddress]);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     await dispatch(
  //       getDeviceProcessInfoAction(deviceIpAddress, parseInt(streamHour))
  //     );
  //   };
  //   fetchData();
  //   const intervalId = setInterval(fetchData, 30000);
  //   return () => {
  //     clearInterval(intervalId);
  //   };
  // }, [dispatch, streamHour]);

  /*****  PSU LIST  *******/

  // const capitalizeAndSplit = (str) => {
  //   const words = str.split(/(?=[A-Z])/);
  //   return words
  //     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  //     .join(" ");
  // };

  // //let transformedPIUArray = [];
  // let PsuSet = devicesystemdata["psuList"];
  // const transformedPIUArray = [];

  // if (Array.isArray(PsuSet)) {
  //   PsuSet.forEach((obj) => {
  //     const transformedObj = obj
  //       ? Object.entries(obj).map(([key, value]) => ({
  //           label: capitalizeAndSplit(key),
  //           value: value !== null ? String(value) : null,
  //         }))
  //       : [];

  //     transformedPIUArray.push(transformedObj);
  //   });
  // }

  // //let transformedPIUArray = [];
  // let FanSet = devicesystemdata["fanList"];
  // const FanArray = [];

  // if (Array.isArray(FanSet)) {
  //   FanSet.forEach((obj) => {
  //     const fanObj = obj
  //       ? Object.entries(obj).map(([key, value]) => ({
  //           label: capitalizeAndSplit(key),
  //           value: value !== null ? String(value) : null,
  //         }))
  //       : [];

  //     FanArray.push(fanObj);
  //   });
  // }

  // let ThermalSet = devicesystemdata["thermalSensorList"];
  // const ThermalArray = [];

  // if (Array.isArray(FanSet)) {
  //   ThermalSet.forEach((obj) => {
  //     const thermalObj = obj
  //       ? Object.entries(obj)?.map(([key, value]) => ({
  //           label: capitalizeAndSplit(key),
  //           value: value !== null ? String(value) : null,
  //         }))
  //       : [];

  //     ThermalArray.push(thermalObj);
  //   });
  // }
  // *********** All table *********//
  const Capitalize = (str) => {
    const split = str.charAt(0).toUpperCase() + str.slice(1);
    const arrlist = split.split(/(?=[A-Z])/);
    //console.log(arrlist);
    let txt = ``;
    arrlist.forEach(myFunction);

    function myFunction(value, index, array) {
      txt += value + `<br>`;
    }
    //console.log(txt);
    return txt;
  };
  //console.log(devicesystemdata);
  var psuinfo = "";
  var transceiverinfo = "";
  var fanstableinfo = "";
  var thermalfaninfo = "";
  if (devicesystemdata !== undefined) {
    Object.keys(devicesystemdata).map((tbkey, index) => {
      // Thermal table
      if (tbkey == "thermalSensorList") {
        Object.keys(devicesystemdata[tbkey]).map((trkey, index2) => {
          if (index2 == 0) {
            //console.log(devicesystemdata[tbkey][trkey]);
            thermalfaninfo += `
            <thead style="text-align:left">
            <tr>`;
            Object.keys(devicesystemdata[tbkey][trkey]).map((thkey, index) => {
              thermalfaninfo += `<th>${Capitalize(thkey)}</th>`;
            });
            thermalfaninfo += `
            </tr>
            </thead>
            <tbody>`;

            thermalfaninfo += `<tr>`;
            Object.values(devicesystemdata[tbkey][trkey]).map(
              (thval, index) => {
                thermalfaninfo += `<td>${thval}</td>`;
              }
            );
            thermalfaninfo += `</tr>`;
          } else {
            thermalfaninfo += `<tr>`;
            Object.values(devicesystemdata[tbkey][trkey]).map(
              (thval, index) => {
                thermalfaninfo += `<td>${thval}</td>`;
              }
            );
            thermalfaninfo += `</tr>`;
          }
        });
        thermalfaninfo += `</tbody>`;
      }
      // Transceiver Information
      if (tbkey == "transceiverList") {
        Object.keys(devicesystemdata[tbkey]).map((trkey, index2) => {
          if (index2 == 0) {
            //console.log(devicesystemdata[tbkey][trkey]);
            transceiverinfo += `
            <thead style="text-align:left">
            <tr>`;
            Object.keys(devicesystemdata[tbkey][trkey]).map((thkey, index) => {
              transceiverinfo += `<th>${Capitalize(thkey)}</th>`;
            });
            transceiverinfo += `
            </tr>
            </thead>
            <tbody>`;

            transceiverinfo += `<tr>`;
            Object.values(devicesystemdata[tbkey][trkey]).map(
              (thval, index) => {
                transceiverinfo += `<td>${thval}</td>`;
              }
            );
            transceiverinfo += `</tr>`;
          } else {
            transceiverinfo += `<tr>`;
            Object.values(devicesystemdata[tbkey][trkey]).map(
              (thval, index) => {
                transceiverinfo += `<td>${thval}</td>`;
              }
            );
            transceiverinfo += `</tr>`;
          }
        });
        transceiverinfo += `</tbody>`;
      }

      // PSU List Information
      if (tbkey == "psuList") {
        Object.keys(devicesystemdata[tbkey]).map((trkey, index2) => {
          if (index2 == 0) {
            //console.log(devicesystemdata[tbkey][trkey]);
            psuinfo += `
                  <thead style="text-align:left">
                  <tr>`;
            Object.keys(devicesystemdata[tbkey][trkey]).map((thkey, index) => {
              psuinfo += `<th>${Capitalize(thkey)}</th>`;
            });
            psuinfo += `
                  </tr>
                  </thead>
                  <tbody>`;

            psuinfo += `<tr>`;
            Object.values(devicesystemdata[tbkey][trkey]).map(
              (thval, index) => {
                psuinfo += `<td>${thval}</td>`;
              }
            );
            psuinfo += `</tr>`;
          } else {
            psuinfo += `<tr>`;
            Object.values(devicesystemdata[tbkey][trkey]).map(
              (thval, index) => {
                psuinfo += `<td>${thval}</td>`;
              }
            );
            psuinfo += `</tr>`;
          }
        });
        psuinfo += `</tbody>`;
      }

      // FAN List Information
      if (tbkey == "fanList") {
        Object.keys(devicesystemdata[tbkey]).map((trkey, index2) => {
          if (index2 == 0) {
            //console.log(devicesystemdata[tbkey][trkey]);
            fanstableinfo += `
                  <thead style="text-align:left">
                  <tr>`;
            Object.keys(devicesystemdata[tbkey][trkey]).map((thkey, index) => {
              fanstableinfo += `<th>${Capitalize(thkey)}</th>`;
            });
            fanstableinfo += `
                  </tr>
                  </thead>
                  <tbody>`;

            fanstableinfo += `<tr>`;
            Object.values(devicesystemdata[tbkey][trkey]).map(
              (thval, index) => {
                fanstableinfo += `<td>${thval}</td>`;
              }
            );
            fanstableinfo += `</tr>`;
          } else {
            fanstableinfo += `<tr>`;
            Object.values(devicesystemdata[tbkey][trkey]).map(
              (thval, index) => {
                fanstableinfo += `<td>${thval}</td>`;
              }
            );
            fanstableinfo += `</tr>`;
          }
        });
        fanstableinfo += `</tbody>`;
      }
    });
  }
  // *********** start *********** //
  var oid_list = [];
  var oid_timestamp = "";

  const handleRemoveOid = async (item) => {
    let DeletePayload = {
      deviceId: deviceIpAddress,
      oid: item.oid,
    };
    try {
      await dispatch(deleteOidListData(DeletePayload));
      await dispatch(getOidList(deviceIpAddress));
      dispatch(
        getDeviceProcessInfoAction(deviceIpAddress, parseInt(streamHour))
      );
    } catch (error) {
      // Handle error if needed
    } finally {
      //  setIsLoading(false);
    }
  };

  const label_time = [];
  const cpuinfo = [
    {
      name: "total",
      data: [],
    },
  ];
  const memoryinfo = [
    {
      name: "usage",
      data: [],
    },
  ];
  const faninfo = [];
  const thermalinfo = [];
  var maxramsize = "";

  if (deviceprocessdata !== undefined && deviceprocessdata !== null) {
    Object.keys(deviceprocessdata).map((innerkey1, index) => {
      if (deviceprocessdata[innerkey1].timestamp !== null) {
        label_time.push(
          moment(deviceprocessdata[innerkey1].timestamp).format("h:mm:ss")
        );
      }

      // CPU info
      if (
        deviceprocessdata[innerkey1].cpuInfo !== null &&
        deviceprocessdata[innerkey1].cpuInfo !== undefined
      ) {
        cpuinfo[0].data.push(
          parseFloat(
            deviceprocessdata[innerkey1].cpuInfo.total !== undefined
              ? deviceprocessdata[innerkey1].cpuInfo.total
              : 0.0
          ).toFixed(2)
        );
      }

      // Memory info
      if (
        deviceprocessdata[innerkey1].memoryInfo !== null &&
        deviceprocessdata[innerkey1].memoryInfo !== undefined
      ) {
        memoryinfo[0].data.push(deviceprocessdata[innerkey1].memoryInfo.used);
      }
      if (deviceprocessdata[innerkey1].memoryInfo !== null) {
        maxramsize =
          deviceprocessdata[innerkey1].memoryInfo.total !== undefined
            ? deviceprocessdata[innerkey1].memoryInfo.total
            : 0;
      }
      // Thermal info
      if (deviceprocessdata[innerkey1].thermalSensorList !== null) {
        Object.keys(deviceprocessdata[innerkey1].thermalSensorList).map(
          (thermalkey, index2) => {
            if (index == 0) {
              thermalinfo.push({
                name: deviceprocessdata[innerkey1].thermalSensorList[thermalkey]
                  .name,
                data: [
                  deviceprocessdata[innerkey1].thermalSensorList[thermalkey]
                    .temperature,
                ],
              });
            } else {
              thermalinfo[index2].data.push(
                deviceprocessdata[innerkey1].thermalSensorList[thermalkey]
                  .temperature
              );
            }
          }
        );
      }
      // Fan info
      if (
        deviceprocessdata[innerkey1] !== null &&
        deviceprocessdata[innerkey1].fanList !== null
      ) {
        Object.keys(deviceprocessdata[innerkey1].fanList).map(
          (fankey, index3) => {
            if (index == 0) {
              faninfo.push({
                name: deviceprocessdata[innerkey1].fanList[fankey].name,
                data: [deviceprocessdata[innerkey1].fanList[fankey].rpm],
              });
            } else {
              faninfo[index3].data.push(
                deviceprocessdata[innerkey1].fanList[fankey].rpm
              );
            }
          }
        );
      }
      // Oid lists
      if (deviceprocessdata.length - 1 == index) {
        oid_timestamp = moment(deviceprocessdata[index].timestamp).format(
          "HH:mm:ss"
        );
        if (
          deviceprocessdata[innerkey1] !== null &&
          deviceprocessdata[innerkey1].customOidFieldList !== null &&
          deviceprocessdata[innerkey1].customOidFieldList.length > 0
        ) {
          //console.log(deviceprocessdata[innerkey1].customOidFieldList);
          oid_list = deviceprocessdata[innerkey1].customOidFieldList;
          // Object.values(deviceprocessdata[innerkey1].customOidFieldList).map(
          //   (thkey, index) => {
          //     console.log(thkey);
          //     oid_table +=
          //       `<div key=${index} className="row">
          //       <div className="col-8">
          //         <h3>${thkey.name}</h3>
          //         <p>OID: ${thkey.oid}</p>
          //       </div>
          //       <div className="col-4">
          //         <i
          //           className="ri-delete-back-2-line"
          //           style={{
          //             float: "right",
          //             fontSize: "24px",
          //             color: "red",
          //           }}
          //           onClick={()=>` +
          //       handleRemoveOid(thkey) +
          //       `}
          //         ></i>
          //       </div>
          //       <hr style={{ color: "blue" }} />
          //     </div>`;
          //   }
          // );
          // oid_table = `<div key=${index} className="row">
          //   <div className="col-8">
          //     <h3>{item.name}</h3>
          //     <p>OID: {item.oid}</p>
          //   </div>
          //   <div className="col-4">
          //     <i
          //       className="ri-delete-back-2-line"
          //       style={{
          //         float: "right",
          //         fontSize: "24px",
          //         color: "red",
          //       }}
          //       onClick={() => handleRemoveOid(item)}
          //     ></i>
          //   </div>
          //   <hr style={{ color: "blue" }} />
          // </div>`;
        }
      }
    });
  }

  //****************************************************** */
  // Pre_code start

  // const infoLiveLabels = [];
  // const timestamps =
  //   Array.isArray(deviceprocessdata) &&
  //   deviceprocessdata != undefined &&
  //   deviceprocessdata != null
  //     ? deviceprocessdata.map((time) => time?.timestamp)
  //     : [];
  // const convertedTimestamps = timestamps.map((timestamp) =>
  //   moment(timestamp).format("HH:mm:ss")
  // );

  // infoLiveLabels.push(...convertedTimestamps);
  // console.log("infoLiveLabels");
  // console.log(infoLiveLabels);

  // /********FAN GRAPH*********/

  // const fanRPMAndNameArray = Array?.isArray(deviceprocessdata)
  //   ? deviceprocessdata?.map(({ fanList }) =>
  //       fanList.map(({ description, rpm }) => ({
  //         name: description || "",
  //         rpm: rpm?.toString() || "",
  //       }))
  //     )
  //   : [];

  // const fanDataByFanName = fanRPMAndNameArray
  //   ?.flat()
  //   ?.reduce((result, { name, rpm }) => {
  //     if (result[name]) {
  //       result[name].data?.push(rpm);
  //     } else {
  //       result[name] = { name, data: [rpm] };
  //     }
  //     return result;
  //   }, {});

  // const fanLiveStreams = Object?.values(fanDataByFanName)?.map(
  //   ({ name, data }) => ({
  //     name,
  //     data: data.map(String),
  //   })
  // );

  // const filteredFanLiveStream = FilterJSON(fanLiveStreams);
  // console.log("main data");
  // console.log(deviceprocessdata);
  // console.log("filteredFanLiveStream");
  // console.log(filteredFanLiveStream);

  // /********Memory Graph*********/
  // const maxmemoryinfo = Array?.isArray(deviceprocessdata)
  //   ? deviceprocessdata[0]
  //   : "";
  // const dataForFilter = Array?.isArray(deviceprocessdata)
  //   ? deviceprocessdata.map(({ memoryInfo }) => ({
  //       name: "usage",
  //       data: [memoryInfo?.used !== null ? memoryInfo.used : ""],
  //     }))
  //   : [];

  // const memoryLiveStream = FilterJSON(dataForFilter);
  // console.log("memoryLiveStream");
  // console.log(maxmemoryinfo);
  // console.log(memoryLiveStream);
  // /********CPU Graph*********/

  // const cpuData = Array?.isArray(deviceprocessdata)
  //   ? deviceprocessdata.map(({ cpuInfo }) => ({
  //       idle: cpuInfo?.idle || "",
  //       total: cpuInfo?.total || "",
  //     }))
  //   : [];
  // const dataForCpuFilter = cpuData?.map(({ total }) => ({
  //   name: "total",
  //   data: [total !== null ? total : ""],
  // }));

  // const cpuLiveStream = FilterJSON(dataForCpuFilter);
  // console.log("cpuLiveStream");
  // console.log(cpuLiveStream);

  // ************ End *************

  /********thermalSensorGraph*********/

  // const ThermalData = Array?.isArray(deviceprocessdata)
  //   ? deviceprocessdata.flatMap(({ thermalSensorList }) => {
  //       if (!thermalSensorList) {
  //         return [];
  //       }
  //       return thermalSensorList.map(
  //         ({ description = "Unknown", temperature = "N/A" }) => ({
  //           description,
  //           temperature: temperature.toString(),
  //         })
  //       );
  //     })
  //   : [];

  // const tempDataByThermalDescription = ThermalData?.reduce(
  //   (result, { description, temperature }) => {
  //     if (result[description]) {
  //       result[description].data.push(temperature);
  //     } else {
  //       result[description] = { description, data: [temperature] };
  //     }
  //     return result;
  //   },
  //   {}
  // );

  // const dataLength =
  //   tempDataByThermalDescription?.["CPU Core"]?.data?.length || 0;
  // const warningvalue = 45000;
  // const errorValue = 55000;
  // const shutdownValue = 60000;

  // if (deviceOsVersion !== "sonic") {
  //   var warningarray = Array(dataLength)?.fill(warningvalue);
  //   var errorarray = Array(dataLength)?.fill(errorValue);
  //   var shutdownarray = Array(dataLength)?.fill(shutdownValue);

  //   const tempDataByThermal = {
  //     warning: { description: "warning", data: warningarray },
  //     error: { description: "error", data: errorarray },
  //     shutdown: { description: "shutdown", data: shutdownarray },
  //   };

  //   // Merge tempDataByThermal into tempDataByThermalDescription
  //   Object.entries(tempDataByThermal).forEach(([key, value]) => {
  //     if (tempDataByThermalDescription[key]) {
  //       tempDataByThermalDescription[key].data.push(...value.data);
  //     } else {
  //       tempDataByThermalDescription[key] = value;
  //     }
  //   });
  // }

  // const thermalLiveStream = Object.values(tempDataByThermalDescription).map(
  //   ({ description, data }) => ({
  //     name: description,
  //     data: data.map(String),
  //   })
  // );

  // Pre_code end
  /********Transceiver List********/

  // const transceiverList = devicesystemdata.transceiverList || [];
  // const transformedTransArray = transceiverList.map((obj) => {
  //   const transformedTransObj = Object.entries(obj).map(([key, value]) => ({
  //     label: capitalizeAndSplit(key),
  //     value,
  //   }));
  //   return transformedTransObj;
  // });

  // const selectStreamTime = (event) => {
  //   setStreamHour(event.target.value);
  //   dispatch(getDeviceProcessInfoAction(deviceIpAddress, event.target.value));
  //   dispatch(getOpticalMonitorData(deviceIpAddress, event.target.value));
  // };

  // const handleRemoveOid = async (item) => {
  //   let DeletePayload = {
  //     deviceId: deviceIpAddress,
  //     oid: item.oid,
  //   };

  //   try {
  //     await dispatch(deleteOidListData(DeletePayload));
  //     await dispatch(getOidList(deviceIpAddress));
  //   } catch (error) {
  //     // Handle error if needed
  //   } finally {
  //     //  setIsLoading(false);
  //   }
  // };

  // function transformObject(customOidFieldList) {
  //   const result = {};

  //   customOidFieldList?.forEach((obj) => {
  //     const { name, oid, value, timestamp } = obj;

  //     if (!result[name]) {
  //       result[name] = [];
  //     }

  //     result[name]?.push({ oid, value, timestamp });
  //   });

  //   return result;
  // }

  // const transformedObject = transformObject(customOidFieldList);

  // const transponderCustomLiveStream = {};

  // Object.entries(transformedObject)?.forEach(([name, values]) => {
  //   values?.forEach((value, index) => {
  //     if (!transponderCustomLiveStream[index]) {
  //       transponderCustomLiveStream[index] = {};
  //     }
  //     transponderCustomLiveStream[index][name] = value;
  //   });
  // });

  // let chartData = [];
  // if (
  //   Array.isArray(customOidFieldList) &&
  //   customOidFieldList != undefined &&
  //   customOidFieldList != null
  // ) {
  //   customOidFieldList.forEach((obj) => {
  //     const { name, value } = obj;
  //     if (!chartData[name]) {
  //       chartData[name] = [];
  //     }
  //     chartData[name].push(value);
  //   });
  // } else {
  //   console.error("customOidFieldList is not an array or is undefined.");
  // }

  // if (Array.isArray(OidList) && OidList != undefined && OidList != null) {
  //   OidList.forEach((obj) => {
  //     const { name, value } = obj;
  //     if (!chartData[name]) {
  //       chartData[name] = [];
  //     }
  //     chartData[name].push(value);
  //   });
  // } else if (typeof OidList === "undefined") {
  //   console.error("OidList is undefined.");
  // } else {
  //   console.error("OidList is not an array.");
  // }

  // // Output the separated chartData

  // const formattedChartData = Object.entries(chartData)?.map(([name, data]) => ({
  //   name,
  //   data,
  // }));

  // const ComparedData = formattedChartData?.map((item) => item.name);
  // const filteredList =
  //   CompareOidList != undefined && CompareOidList != null
  //     ? CompareOidList?.filter((item) => ComparedData?.includes(item))
  //     : [];

  // const formattedLabels = [];
  // chartData?.map((chartData) => formattedLabels.push(chartData?.timestamp));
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
                  <Table
                    className="table-striped table-nowrap align-middle mb-0"
                    dangerouslySetInnerHTML={{ __html: psuinfo }}
                  ></Table>
                  {/* <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        {transformedPIUArray[0]?.map((obj, index) => (
                          <th key={index}>{obj?.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {transformedPIUArray?.map((innerArray, rowIndex) => (
                        <tr key={rowIndex}>
                          {innerArray.map((obj, index) => (
                            <td key={index}>{obj.value}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </Table> */}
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
                  <Table
                    className="table-striped table-nowrap align-middle mb-0"
                    dangerouslySetInnerHTML={{ __html: transceiverinfo }}
                  ></Table>
                  {/* <Table className="table-striped table-nowrap align-middle mb-0">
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
                  </Table> */}
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Thermal Information</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table
                    className="table-striped table-nowrap align-middle mb-0"
                    dangerouslySetInnerHTML={{ __html: thermalfaninfo }}
                  ></Table>
                  {/* <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        {ThermalArray[0]?.map((obj, index) => (
                          <th key={index}>{obj?.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {ThermalArray?.map((innerArray, rowIndex) => (
                        <tr key={rowIndex}>
                          {innerArray.map((obj, index) => (
                            <td key={index}>{obj.value}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </Table> */}
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Fan Information</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table
                    className="table-striped table-nowrap align-middle mb-0"
                    dangerouslySetInnerHTML={{ __html: fanstableinfo }}
                  ></Table>
                  {/* <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        {FanArray[0]?.map((obj, index) => (
                          <th key={index}>{obj?.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {FanArray?.map((innerArray, rowIndex) => (
                        <tr key={rowIndex}>
                          {innerArray.map((obj, index) => (
                            <td key={index}>{obj.value}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </Table> */}
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
      <Container fluid>
        <Row>
          {/* <Col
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
          </Col> */}
          <Col lg={6}>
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
                  data={cpuinfo}
                  label={label_time}
                  title="CPU Total used (%)"
                  dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
                />
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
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
                <MarketplaceChartMax
                  data={memoryinfo}
                  label={label_time}
                  max={maxramsize}
                  title="Memory Used (GB)"
                  dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
                />
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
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
                  data={faninfo}
                  label={label_time}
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
                    data={thermalinfo}
                    label={label_time}
                    title="Temperature"
                    dataColors='["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF", "#FFA500", "#800080","#FF0000", "#00FF00", "#0000FF"]'
                  />
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">
                  Custom Monitoring (using SNMP) &nbsp;
                  <i className="ri-information-line" id="customTooltip"></i>
                  <UncontrolledTooltip placement="right" target="customTooltip">
                    Custom Historical tracking using SNMP
                  </UncontrolledTooltip>
                  <DynamicGraph />
                </h4>
              </CardHeader>
              <CardBody
                className="card-list"
                // style={{
                //   height: "368px",
                //   overflowY: "scroll",
                //   msScrollbarHighlightColor: "red",
                // }}
                // dangerouslySetInnerHTML={{ __html: oid_table }}
              >
                {/* dangerouslySetInnerHTML={{ __html: oid_table }} */}

                <div className="row">
                  {oid_list && oid_list.length === 0 ? (
                    <div className="col-12">
                      <div
                        className="empty-message-container"
                        style={{ marginTop: "20px" }}
                      >
                        <p className="text-center">
                          Custom Monitoring List is empty.
                        </p>
                      </div>
                    </div>
                  ) : (
                    oid_list?.map((item, index) => (
                      <div className="col-4" key={index}>
                        <Card>
                          <CardHeader style={{ width: "100%" }}>
                            <h2
                              className="card-title mb-0"
                              style={{ width: "100%" }}
                            >
                              {" "}
                              {item.name}{" "}
                              <span
                                style={{
                                  fontSize: "14px",
                                  fontWeight: "normal",
                                }}
                              >
                                OID: {item.oid}
                              </span>
                              <i
                                className="ri-close-circle-line"
                                style={{
                                  float: "right",
                                  fontSize: "18px",
                                  color: "red",
                                  right: "2px",
                                }}
                                onClick={() => handleRemoveOid(item)}
                              ></i>
                            </h2>
                          </CardHeader>
                          <CardBody>
                            {" "}
                            <MarketplaceChart
                              data={[item]}
                              label={oid_timestamp}
                              title={item?.name}
                              dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
                            />
                          </CardBody>
                        </Card>
                        {/* <div className="row">
                          <h3>
                            {item.name}{" "}
                            <span
                              style={{ fontSize: "14px", fontWeight: "normal" }}
                            >
                              OID: {item.oid}
                            </span>
                            <i
                              className="ri-close-circle-line"
                              style={{
                                float: "right",
                                fontSize: "24px",
                                color: "red",
                                right: "2px",
                              }}
                              onClick={() => handleRemoveOid(item)}
                            ></i>
                          </h3>
                        </div> */}
                      </div>
                    ))
                  )}
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
        {/* <Row>
          <div className="row">
            {formattedChartData?.map((item, index) => {
              if (
                filteredList &&
                Array?.isArray(filteredList) &&
                filteredList?.includes(item?.name)
              ) {
                return (
                  <div className="col-4" key={index}>
                    <Card className="mt-4">
                      <CardHeader style={{ color: "#0ab39c" }}>
                        {item?.name}
                      </CardHeader>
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
        </Row> */}
      </Container>
    </>
  );
};

export default Peripherals;
