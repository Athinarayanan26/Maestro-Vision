import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getSystemInfoData } from "../../../../store/AdvancedPacketBroker/action";
import {
  updateDeviceSetting,
  getDeviceCredentials,
} from "../../../../store/actions";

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
import {
  getLicenseListAction,
} from "../../../../store/DevicesList/action";
const SystemInformation = (props) => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | Overview";
      const sysInfo = {};
      const dispatch = useDispatch();
      const deviceIpAddress = useParams().id;
      const deviceosVersion = useParams().osVersion;
      const piuInfo = [{ PRESENT: [], UNPLUGGED: [] }];
      const psuInfo = [{ RUNNING: [], UNPLUGGED: [] }];
    
      const transeiverInfo = [{ PRESENT: [], UNPLUGGED: [] }];
      const devicesystemdata = useSelector(
        (state) => state.AdvancedPP_reducer.pro_getsysteminfo
      );
      const getlicensedata = useSelector(
        (state) => state.DevicesListData.getlicenselistdata
      );
      useEffect(() => {
        dispatch(getSystemInfoData(deviceIpAddress));
        dispatch(getLicenseListAction({
          deviceId: deviceIpAddress
        }))
      }, [dispatch]);
    
      useEffect(() => {
        dispatch(getDeviceCredentials({ deviceId: deviceIpAddress }));
      }, []);
    
      const deviceUserDetails = useSelector(
        (state) => state.DevicesListData.deviceCredentials
      );
    
      if (devicesystemdata != undefined) {
        for (const keys in devicesystemdata) {
          if (keys === "transceiverList") {
            Object.values(devicesystemdata[keys]).map((values, index) => {
              const presence = values?.presence;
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
              const status = values?.piuStatus;
              const name = values?.name;
              if (status === true) {
                piuInfo[0]["PRESENT"].push(name);
              } else if (status === false) {
                piuInfo[0]["UNPLUGGED"].push(name);
              }
            });
          }
          if (keys === "psuList") {
            Object.values(devicesystemdata[keys]).map((values, index) => {
              const status = values?.status === "true";
              const name = values?.name;
              if (status === true) {
                psuInfo[0]["RUNNING"].push(name);
              } else if (status === false) {
                psuInfo[0]["UNPLUGGED"].push(name);
              }
            });
          }
        }
      }
    
      const capitalizeAndSplit = (str) => {
        const words = str.split(/(?=[A-Z])/);
        return words
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
      };
    
      let SystemInfoTableRow;
    
          SystemInfoTableRow =
          devicesystemdata ? Object.entries(devicesystemdata).map(([key, value]) => ({
                  label: capitalizeAndSplit(key),
                  value,
                }))
              : [];
    
      const columnSize = 2;
      const groupedRows = Array?.from(
        { length: Math.ceil(SystemInfoTableRow?.length / columnSize) },
        (_, index) =>
          SystemInfoTableRow?.slice(index * columnSize, (index + 1) * columnSize)
      );
    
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
                                <span>
                                  <h4>No device Information Found</h4>
                                </span>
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
                                {rowGroup.length < columnSize &&
                                  Array.from(
                                    { length: columnSize - rowGroup.length },
                                    (_, emptyIndex) => (
                                      <React.Fragment key={`empty-${emptyIndex}`}>
                                        <td></td>
                                        <td></td>
                                      </React.Fragment>
                                    )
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
            </Row>
          </Container>
        </>
      );
    };
    
    export default SystemInformation;