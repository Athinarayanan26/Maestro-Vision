/* eslint-disable no-loss-of-precision */
import React, { useEffect, useState, useMemo, useImperativeHandle, forwardRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loadersm from "../../Components/Common/Loadersm";
import {
  getDeviceStatsInfoAction,
  deleteDeviceStatsInfoAction,
} from "../../store/DevicesList/action";

import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Col,
  Container,
  Row,
  Table,
  UncontrolledTooltip,
} from "reactstrap";
import Loader from "../../Components/Common/Loader";


const TrafficStats = forwardRef(function TrafficStats(props, ref) {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | Traffic Status";
  const dispatch = useDispatch();
  const deviceName = useParams().osVersion;
  const deviceIpAddress = useParams().id;
  const MINUTE_MS = 15000;

  useEffect(() => {
    dispatch(getDeviceStatsInfoAction(deviceIpAddress));
    let interval = setInterval(() => {
      dispatch(getDeviceStatsInfoAction(deviceIpAddress));
    }, MINUTE_MS);
    return () => {
      clearInterval(interval);
    };
  }, [dispatch]);

  const devicestatsdata = useSelector(
    (state) => state.DevicesListData.devicestatsdata
  );
  const { systemtrafficLoading } = useSelector((state) => ({
    systemtrafficLoading: state?.DevicesListData?.systemtrafficLoading,
  }));

  useEffect(() => {
    if (!systemtrafficLoading) {
      dispatch(getDeviceStatsInfoAction(deviceIpAddress));
    }
  }, [systemtrafficLoading]);

  const interfaceStatisticsInfo = [];

  if (devicestatsdata != undefined) {
    for (const keys in devicestatsdata) {
      if (keys === "interfaceStatistics") {
        Object.keys(devicestatsdata[keys]).map((key, index) => {
          interfaceStatisticsInfo.push(devicestatsdata[keys][key]);
        });
      }
    }
  }

  const handleRefresh = () => {
    dispatch(getDeviceStatsInfoAction(deviceIpAddress));
  };

  const handleClearStats = () => {
    dispatch(deleteDeviceStatsInfoAction(deviceIpAddress));
  };

  useImperativeHandle(ref, () => ({
    handleRefresh,
    handleClearStats
  }));

  
 
  return (
    <Container fluid>
    

      <Row>
        <Col lg={12}>
          <Card>
          
            <CardBody>
              <div className="table-responsive">
                <Table className="table-striped table-nowrap align-middle mb-0">
                  <thead>
                    <tr>
                      <th scope="col">ID</th>
                      <th scope="col">Interface Name</th>
                      <th scope="col">packetIn</th>
                      <th scope="col">packetInError</th>
                      <th scope="col">packetInDiscard</th>
                      <th scope="col">packetOut</th>
                      <th scope="col">packetOutError</th>
                      <th scope="col">packetOutDiscard</th>
                    </tr>
                  </thead>

                  {interfaceStatisticsInfo.length <= 0 ? (
                    <tbody>
                      <tr>
                        <td colSpan="8">
                          <div className="text-center">
                            <Loader />
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  ) : (
                    <tbody>
                      {interfaceStatisticsInfo.map((item, index) => (
                        item.isLicensed === true && (
                          <tr key={index}>
                            <td>{index}</td>
                            <td >
                              
                                {item.interfaceName}
                            
                            </td>
                            <td>{item.counter.packetIn}</td>
                            <td>{item.counter.packetInError}</td>
                            <td>{item.counter.packetInDiscard}</td>
                            <td>{item.counter.packetOut}</td>
                            <td>{item.counter.packetOutError}</td>
                            <td>{item.counter.packetOutDiscard}</td>
                          </tr>
                        )
                      ))}
                    </tbody>
                  )}
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
});

export default TrafficStats;