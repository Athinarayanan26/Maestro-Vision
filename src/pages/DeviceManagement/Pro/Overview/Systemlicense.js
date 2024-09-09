import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getSystemInfoData } from "../../../../store/AdvancedPacketBroker/action";
import { SimplePie } from "../../../Charts/PieCharts";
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
} from "reactstrap";
import {
  verifyLicenseKeyAction,
  getLicenseListAction,
} from "../../../../store/DevicesList/action";
const Systemlicense = (props) => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | Overview";
      const sysInfo = {};
      const dispatch = useDispatch();
      const deviceIpAddress = useParams().id;
      console.log('deviceIpAddress',deviceIpAddress);
      const deviceosVersion = useParams().osVersion;
      const piuInfo = [{ PRESENT: [], UNPLUGGED: [] }];
      const psuInfo = [{ RUNNING: [], UNPLUGGED: [] }];
    
      const transeiverInfo = [{ PRESENT: [], UNPLUGGED: [] }];
      // const devicesystemdata = useSelector(
      //   (state) => state.DevicesListData.devicesystemdata
      // );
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
    
      return (
        <>
          <Container fluid>
            <Row>
              <Col lg={12}>
                <Card className="border border-3 rounded-3">
                  <CardBody>
                    <h5 className="mb-0">Software License Pro:</h5>
                    <div
                      style={{
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: "10px",
                        lineHeight:"30px"
                      }}
                    >
                      <div
                    style={{ flex: 1, marginRight: "15px",maxWidth:"100%" }}
                  >
                    License Key : {getlicensedata?.license_key}
                  </div>
                      <div
                        style={{ flex: 1, marginRight: "10px"}}
                      >
                        Status :{" "}
                        {getlicensedata.validity == "valid" ? (
                          <span className="badge bg-success">
                            License verified
                          </span>
                        ) : (
                          <span className="badge bg-danger">
                            License not verified
                          </span>
                        )}
                      </div>
                      <div
                        style={{ flex: 1, marginRight: "10px"}}
                      >
                        Validity : {getlicensedata?.life_time}
                      </div>
                      <div
                        style={{ flex: 1, marginRight: "10px"}}
                      >
                        Support End Date : {getlicensedata?.support_end_date}
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </Col>    
            </Row>
          </Container>
        </>
      );
    };
    
    export default Systemlicense;