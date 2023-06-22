import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getDeviceSystemInfoAction } from "../../store/DevicesList/action";
import { SimplePie } from "../Charts/PieCharts";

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

const DeviceOverview = (props) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const deviceosVersion = useParams().osVersion;



  useEffect(() => {
    dispatch(getDeviceSystemInfoAction(deviceIpAddress));
  }, [dispatch]);

  const devicesystemdata = useSelector(
    (state) => state.DevicesListData.devicesystemdata
  );
  console.log("devicesystemdata", devicesystemdata)

  const sysInfo = {};
  const transeiverInfo = [{ PRESENT: [], UNPLUGGED: [] }];
  const piuInfo = [{ PRESENT: [], UNPLUGGED: [] }];
  const psuInfo = [{ RUNNING: [], UNPLUGGED: [] }];

  if (devicesystemdata != undefined) {
    //console.log(devicesystemdata["transceiverList"]);

    for (const keys in devicesystemdata) {
      console.log(keys);

      if (keys === "sysInfo") {
        const onieInfo = devicesystemdata[keys]?.sys?.state?.["onie-info"];
        if (onieInfo) {
          Object.keys(onieInfo).map((key, index) => {
            console.log(key);
            sysInfo[key.replace("-", "")] = onieInfo[key];
          });
        }
      }

      if (keys === "transceiverList") {
        Object.values(devicesystemdata[keys]).map((values, index) => {
          const presence = values?.transceiver?.state?.presence;
          const name = values?.name;

          if (presence === "PRESENT") {
            transeiverInfo[0]["PRESENT"].push(name);
          } else if (presence === "UNPLUGGED") {
            transeiverInfo[0]["UNPLUGGED"].push(name);
          }
        });
      }

      if (keys === "piuList") {
        Object.values(devicesystemdata[keys]).map((values, index) => {
          const status = values?.piu?.state?.status;
          const name = values?.name;

          if (status === "PRESENT") {
            piuInfo[0]["PRESENT"].push(name);
          } else if (status === "UNPLUGGED") {
            piuInfo[0]["UNPLUGGED"].push(name);
          }
        });
      }
      if (keys === "psuList") {
        Object.values(devicesystemdata[keys]).map((values, index) => {
          const status = values?.psu?.state?.status;
          const name = values?.name;

          if (status === "RUNNING") {
            psuInfo[0]["RUNNING"].push(name);
          } else if (status === "UNPLUGGED-OR-FAILED") {
            psuInfo[0]["UNPLUGGED"].push(name);
          }
        });
      }

    }

    console.log(sysInfo);

  }

  console.log(transeiverInfo, piuInfo, psuInfo);

    const capitalizeAndSplit = (str) => {
      const words = str.split(/(?=[A-Z])/);
      return words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

  let SystemInfoTableRow;

  switch (deviceosVersion && deviceosVersion.toLowerCase()) {
    case "sonic":
      SystemInfoTableRow = devicesystemdata && devicesystemdata.sysInfo
        ? Object.entries(devicesystemdata.sysInfo).map(([key, value]) => ({
          label: capitalizeAndSplit(key),
          value,
        }))
        : [];
      break;
    case "goldstone":
      SystemInfoTableRow = devicesystemdata && devicesystemdata.sysInfo && devicesystemdata.sysInfo.onie_info
        ? Object.entries(devicesystemdata.sysInfo.onie_info).map(([key, value]) => ({
          label: capitalizeAndSplit(key),
          value,
        }))
        : [];
      break;
    default:
      SystemInfoTableRow = [];
      break;
  }

  console.log("SystemInfoTableRow", SystemInfoTableRow);

  const columnSize = 3;
  const groupedRows = Array.from({ length: Math.ceil(SystemInfoTableRow.length / columnSize) }, (_, index) =>
    SystemInfoTableRow.slice(index * columnSize, (index + 1) * columnSize)
  );
  console.log("groupedRows", groupedRows)

  return (
    <>
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Card className="border border-3 rounded-3">
              <CardHeader>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span className="card-title mb-0">System Information</span>
                </div>
              </CardHeader>
              <CardBody>
                <Table className="align-middle table-nowrap mb-0">
                  <>
                    <tbody>
                      {groupedRows.length === 0 ? (
                        <tr>
                          <td colSpan={columnSize * 2} className="text-center">
                            <span><h4>No device Info</h4></span>
                          </td>
                        </tr>
                      ) : (
                        groupedRows.map((rowGroup, index) => (
                          <tr key={index}>
                            {rowGroup.map((row, rowIndex) => (
                              <React.Fragment key={rowIndex}>
                                <td>
                                  <strong>{row.label}</strong>
                                </td>
                                <td>{row.value}</td>
                              </React.Fragment>
                            ))}
                            {rowGroup.length < columnSize && (
                              Array.from({ length: columnSize - rowGroup.length }, (_, emptyIndex) => (
                                <React.Fragment key={`empty-${emptyIndex}`}>
                                  <td></td>
                                  <td></td>
                                </React.Fragment>
                              ))
                            )}
                          </tr>
                        ))
                      )}
                    </tbody>

                  </>
                </Table>
              </CardBody>
            </Card>
          </Col>
          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">
                  Transceiver (QSFP)
                  <i class="ri-information-line" id="tranceivee43"></i>
                  <UncontrolledTooltip placement="bottom" target="tranceivee43">
                    Transceiver (QSFP) Information
                  </UncontrolledTooltip>
                </h4>
              </CardHeader>
              <CardBody>
                <SimplePie
                  dataColors='["--vz-secondary","--vz-success"]'
                  value={[
                    transeiverInfo[0]["PRESENT"].length,
                    transeiverInfo[0]["UNPLUGGED"].length,
                  ]}
                  label={[
                    "PRESENT (" +
                    transeiverInfo[0]["PRESENT"].length +
                    " Ports)",
                    "UNPLUGGED (" +
                    transeiverInfo[0]["UNPLUGGED"].length +
                    " Ports)",
                  ]}
                  title="PRESENT vs UNPLUGGED"
                />
              </CardBody>
            </Card>
          </Col>
          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">
                  PIU Status{" "}
                  <i class="ri-information-line" id="piustatus43"></i>
                  <UncontrolledTooltip placement="bottom" target="piustatus43">
                    PIU Status Information
                  </UncontrolledTooltip>
                </h4>
              </CardHeader>
              <CardBody>
                <SimplePie
                  dataColors='["--vz-success","--vz-danger"]'
                  value={[
                    piuInfo[0]["PRESENT"].length,
                    piuInfo[0]["UNPLUGGED"].length,
                  ]}
                  label={[
                    "PRESENT (" + piuInfo[0]["PRESENT"].length + " Ports)",
                    "UNPLUGGED (" + piuInfo[0]["UNPLUGGED"].length + " Ports)",
                  ]}
                  title="PRESENT vs UNPLUGGED"
                />
              </CardBody>
            </Card>
          </Col>
          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">
                  PSU Status
                  <i class="ri-information-line" id="psustatus43"></i>
                  <UncontrolledTooltip placement="bottom" target="psustatus43">
                    PSU Status Information
                  </UncontrolledTooltip>
                </h4>
              </CardHeader>
              <CardBody>
                <SimplePie
                  dataColors='["--vz-success","--vz-warning"]'
                  value={[
                    psuInfo[0]["RUNNING"].length,
                    psuInfo[0]["UNPLUGGED"].length,
                  ]}
                  label={[
                    "RUNNING (" + psuInfo[0]["RUNNING"].length + " Ports)",
                    "UNPLUGGED (" + psuInfo[0]["UNPLUGGED"].length + " Ports)",
                  ]}
                  title="RUNNING vs UNPLUGGED"
                />
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default DeviceOverview;
