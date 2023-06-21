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

      if (keys === "sysInfo" && keys[sysInfo] != null) {
        Object.keys(devicesystemdata[keys]["sys"]["state"]["onie-info"]).map(
          (key, index) => {
            console.log(key);
            sysInfo[key.replace("-", "")] =
              devicesystemdata[keys]["sys"]["state"]["onie-info"][key];
          }
        );
      }
      if (keys === "transceiverList") {
        Object.values(devicesystemdata[keys]).map((values, index) => {
          if (values["transceiver"]["state"]["presence"] == "PRESENT") {
            transeiverInfo[0]["PRESENT"].push(values["name"]);
          } else if (
            values["transceiver"]["state"]["presence"] == "UNPLUGGED"
          ) {
            transeiverInfo[0]["UNPLUGGED"].push(values["name"]);
          }
        });
      }
      if (keys === "piuList") {
        Object.values(devicesystemdata[keys]).map((values, index) => {
          if (values["piu"]["state"]["status"] == "PRESENT") {
            piuInfo[0]["PRESENT"].push(values["name"]);
          } else if (values["piu"]["state"]["status"] == "UNPLUGGED") {
            piuInfo[0]["UNPLUGGED"].push(values["name"]);
          }
        });
      }
      if (keys === "psuList") {
        Object.values(devicesystemdata[keys]).map((values, index) => {
          if (values["psu"]["state"]["status"] == "RUNNING") {
            psuInfo[0]["RUNNING"].push(values["name"]);
          } else if (
            values["psu"]["state"]["status"] == "UNPLUGGED-OR-FAILED"
          ) {
            psuInfo[0]["UNPLUGGED"].push(values["name"]);
          }
        });
      }
    }

    console.log(sysInfo);

    // console.log(transeiverInfo);
    // var count = {};
    // transeiverInfo[0]["data"].forEach(function (i) {
    //   count[i] = (count[i] || 0) + 1;
    // });
    // console.log(count);
    // Object.values(devicesystemdata).map((value, index) => {
    //   console.log(index);
    //   console.log(value);
    // });

    // System Info
    // Object.values(value["sysInfo"]).map((values, index) => {
    //   sysInfo.push({
    //     name: values["state"]["description"],
    //     data: values["thermal"]["state"]["temperature"].toString(),
    //   });
    // });
    // Transeiver Info
    // Object.values(devicesystemdata["transceiverList"]).map((values, index) => {
    //   transeiverInfo["name"].push(values["name"]);
    //   transeiverInfo["data"].push(values["transceiver"]["state"]["presence"]);
    // });
    // // PIU Info
    // Object.values(devicesystemdata["piuList"]).map((values, index) => {
    //   piuInfo["name"].push(values["name"]);
    //   piuInfo["data"].push(values["piu"]["state"]["status"]);
    // });
    // // PSU Info
    // Object.values(devicesystemdata["psuList"]).map((values, index) => {
    //   psuInfo["name"].push(values["name"]);
    //   psuInfo["data"].push(values["psu"]["state"]["status"]);
    // });
  }

  console.log(transeiverInfo, piuInfo, psuInfo);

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
                    ;
                  </>
                  {/* <tbody>
                    <tr>
                      <td>MAC</td>
                      <td>111</td>
                      <td>Manufacture Date</td>
                      <td>11</td>
                      <td>Mac Range</td>
                      <td>11</td>
                      <td>Port Number</td>
                      <td>11</td>
                    </tr>
                    <tr>
                      <td>Manufacturer</td>
                      <td>11</td>
                      <td>Onie Version</td>
                      <td>11</td>
                      <td>Product Name</td>
                      <td>11</td>
                      <td>Serial Number</td>
                      <td>11</td>
                    </tr>
                    <tr>
                      <td>Platform Name</td>
                      <td>11</td>
                      <td>Country Code</td>
                      <td>11</td>
                      <td>Diag Version</td>
                      <td>11</td>
                      <td></td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>Vendor</td>
                      <td>11</td>
                      <td>Label Revision</td>
                      <td>11</td>
                    </tr>
                  </tbody> */}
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
