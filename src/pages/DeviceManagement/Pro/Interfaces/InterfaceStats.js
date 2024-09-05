import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { trafficData } from "./trafficData";
import { getDeviceStatsInfoAction, deleteDeviceStatsInfoAction } from "../../../../store/actions";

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
import Loader from "../../../../Components/Common/Loader";
const TrafficStats = (props) => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | Interface Statistics";
  const dispatch = useDispatch();
  const deviceName = useParams().osVersion;
  const deviceIpAddress = useParams().id;
  const MINUTE_MS = 15000;
  useEffect(() => {
    dispatch(getDeviceStatsInfoAction(deviceIpAddress));
    //dispatch(deleteDeviceStatsInfoAction(deviceIpAddress));
    let interval = setInterval(() => {
      dispatch(dispatch(getDeviceStatsInfoAction(deviceIpAddress)));
    }, MINUTE_MS);
    return () => {
      clearInterval(interval);
    };
  }, [dispatch]);

  const devicestatsdata = useSelector(
    (state) => state.DevicesListData.devicestatsdata
  );

  let outputObj = {};
  let recursive = (obj, name) => {
    for (let key in obj) {
      if (typeof obj[key] == 'object') {
        recursive(obj[key], name + '_' + key)
      } else {
        outputObj[name + '_' + key] = obj[key];
      }
    }

  }
  recursive(trafficData,'trafficData')
  console.log(JSON.stringify(outputObj));
  // alert(JSON.stringify(outputObj));
  const interfaceStatisticsInfo = [];
  const xconnectStatisticsInfo = [];

  if (devicestatsdata != undefined) {
    for (const keys in devicestatsdata) {
      if (keys === "interfaceStatistics") {
        Object.keys(devicestatsdata[keys]).map((key, index) => {
          interfaceStatisticsInfo.push(devicestatsdata[keys][key]);
        });
      }
      if (keys === "xconnectStatistics") {
        //xconnectStatisticsInfo.push(devicestatsdata[keys]);
        Object.keys(devicestatsdata[keys]).map((key) => {
          Object.keys(devicestatsdata[keys][key]).map((key2, index) => {
            if (key2 != "mode") {
              if (devicestatsdata[keys][key][key2] != null) {
                xconnectStatisticsInfo.push({
                  xconnect: key,
                  ports: key2,
                  interfaceName:
                    devicestatsdata[keys][key][key2]["interfaceName"],
                  packetIn:
                    devicestatsdata[keys][key][key2]["counter"]["packetIn"],
                  packetInError:
                    devicestatsdata[keys][key][key2]["counter"][
                    "packetInError"
                    ],
                  packetInDiscard:
                    devicestatsdata[keys][key][key2]["counter"][
                    "packetInDiscard"
                    ],
                  packetOut:
                    devicestatsdata[keys][key][key2]["counter"]["packetOut"],
                  packetOutError:
                    devicestatsdata[keys][key][key2]["counter"][
                    "packetOutError"
                    ],
                  packetOutDiscard:
                    devicestatsdata[keys][key][key2]["counter"][
                    "packetOutDiscard"
                    ],
                });
              }
            }
          });
        });
      }
    }
  }

  return (
    <>
      {" "}
      <Container fluid>
        <Row>

          <Col lg={12}>
            <Card className="border">
              <CardHeader>
                <h4 className="card-title mb-0">Interface Counter Statistics</h4>
                <div style={{ marginLeft: "auto" }}>
                  <button
                    type="button"
                    className="btn btn-danger btn-icon waves-effect waves-light layout-rightside-btn"
                    style={{
                      width: "auto",
                      minWidth: "100px",
                      marginRight: "10px",
                    }}
                    id="clearstats"
                    onClick={() =>
                      dispatch(deleteDeviceStatsInfoAction(deviceIpAddress))
                    }
                  >
                    Clear Stats
                  </button>
                  <button
                    type="button"
                    className="btn btn-success btn-icon waves-effect waves-light layout-rightside-btn"
                    id="refreshstats"
                    onClick={() =>
                      dispatch(getDeviceStatsInfoAction(deviceIpAddress))
                    }
                  // style={{ backgroundColor: "white", borderColor: "white", color: "green" }}
                  >
                    <i className="ri-refresh-line"></i>
                  </button>

                  <UncontrolledTooltip placement="bottom" target="refreshstats">
                    Refresh Stats
                  </UncontrolledTooltip>
                  <UncontrolledTooltip placement="bottom" target="clearstats">
                    Clear Traffic Stats
                  </UncontrolledTooltip>
                </div>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">Interface Name</th>
                        {interfaceStatisticsInfo.length > 0 && Object.keys(interfaceStatisticsInfo[0].counter).map((key, index) => (
                          typeof interfaceStatisticsInfo[0].counter[key] === 'object' ? (
                            <React.Fragment key={index}>
                              <th scope="col" colSpan={Object.keys(interfaceStatisticsInfo[0].counter[key]).length}>{key}</th>
                              {Object.keys(interfaceStatisticsInfo[0].counter[key]).map((subKey, subIndex) => (
                                <th scope="col" key={subIndex}>{subKey}</th>
                              ))}
                            </React.Fragment>
                          ) : (
                            <th scope="col" key={index}>{key}</th>
                          )
                        ))}
                      </tr>
                    </thead>

                    {interfaceStatisticsInfo.length <= 0 ? (
                      <>
                        <div className="col-12 text-center">
                          <div className="col-12 text-center">
                            <Loader />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <tbody>
                          {interfaceStatisticsInfo.map((item, index) => (
                            item.isLicensed === true ? <>
                              <tr key={index}>
                                <td className="fw-medium">
                                  <span className="badge fs-14 bg-success">
                                    {item.interfaceName}
                                  </span>
                                </td>
                                {Object.keys(item.counter).map((key, index) => (
                                  typeof item.counter[key] === 'object' ? (
                                    Object.keys(item.counter[key]).map((subKey, subIndex) => (
                                      <td key={subIndex}>{item.counter[key][subKey]}</td>
                                    ))
                                  ) : (
                                    <td key={index}>{item.counter[key]}</td>
                                  )
                                ))}
                              </tr>
                            </> : <></>

                          ))}
                        </tbody>
                      </>
                    )}
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default TrafficStats;