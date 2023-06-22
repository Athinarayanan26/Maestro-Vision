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

  useEffect(() => {
    dispatch(getDeviceSystemInfoAction(deviceIpAddress));
  }, [dispatch]);

  const devicesystemdata = useSelector(
    (state) => state.DevicesListData.devicesystemdata
  );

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
//   console.log(devicesystemdata);
//   console.log(devicesystemdata?.sysInfo);
//   console.log(devicesystemdata?.sysInfo?.onie_info);
// console.log(Object.entries(devicesystemdata?.sysInfo?.onie_info));
  const SystemInfoTableRow = devicesystemdata?.length > 0 ? Object.entries(devicesystemdata?.sysInfo?.onie_info) : [].map(([key, value]) => ({ label: capitalizeAndSplit(key), value }));
  console.log("SystemInfoTableRow", SystemInfoTableRow)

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
                      <tr>
                        <td>Software Version</td>
                        <td>{devicesystemdata?.softwareVersion}</td>
                        <td>MAC</td>
                        <td>{sysInfo.mac}</td>
                        <td>Manufacture Date</td>
                        <td>{sysInfo.manufacturedate}</td>
                        <td>Mac Range</td>
                        <td>{sysInfo.macrange}</td>

                      </tr>
                      <tr>
                        <td>Part Number</td>
                        <td>{sysInfo.partnumber}</td>
                        <td>Manufacturer</td>
                        <td>{sysInfo.manufacturer}</td>
                        <td>Onie Version</td>
                        <td>{sysInfo.onieversion}</td>
                        <td>Product Name</td>
                        <td>{sysInfo.productname}</td>

                      </tr>
                      <tr>
                        <td>Serial Number</td>
                        <td>{sysInfo.serialnumber}</td>
                        <td>Platform Name</td>
                        <td>{sysInfo.partnumber}</td>
                        <td>Country Code</td>
                        <td>{sysInfo.countrycode}</td>
                        <td>Diag Version</td>
                        <td>{sysInfo.diagversion}</td>

                      </tr>
                      <tr>
                        <td>Vendor</td>
                        <td>{sysInfo.vendor}</td>
                        <td>Label Revision</td>
                        <td>{sysInfo.labelrevision}</td>
                        <td>Up Time</td>
                        <td>{devicesystemdata?.upTime}</td>
                      </tr>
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
