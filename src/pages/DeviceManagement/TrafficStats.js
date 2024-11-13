/* eslint-disable no-loss-of-precision */
import React, { useEffect, useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loadersm from "../../Components/Common/Loadersm";
import {
  getDeviceStatsInfoAction,
  deleteDeviceStatsInfoAction,
} from "../../store/DevicesList/action";
import ReactApexChart from "react-apexcharts";
import Select from "react-select";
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
import moment from "moment";
import { DOMAIN, PORT_8081, PROTOCOL } from "../../helpers/url_helper";
import axios from "axios";

const TrafficStats = (props) => {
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

  const [timeRange, setTimeRange] = useState('60'); // Default to 15 minutes
  const [historicalData, setHistoricalData] = useState(null);
  const [selectedInterface, setSelectedInterface] = useState(null);

  useEffect(() => {
    const fetchHistoricalData = async () => {
      if (!selectedInterface) return;

      try {
        const requestBody = {
          deviceId: deviceIpAddress,
          filterBy: timeRange === 'all' ? null : timeRange, // Don't send filterBy if "all" is selected
          name: selectedInterface
        };

        const response = await axios.post(
          `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/interface/historicaldata`,
          requestBody
        );

        setHistoricalData(response);
      } catch (error) {
        console.error("Error fetching device status:", error);
        toast.error("Failed to fetch historical data");
      }
    };

    fetchHistoricalData();
    const intervalId = setInterval(fetchHistoricalData, 30000);
    return () => clearInterval(intervalId);
  }, [deviceIpAddress, timeRange, selectedInterface]);

  const refreshData = () => {
    if (selectedInterface) {
      // Refresh historical data
      const fetchHistoricalData = async () => {
        try {
          const requestBody = {
            deviceId: deviceIpAddress,
            filterBy: timeRange === 'all' ? null : timeRange,
            name: selectedInterface
          };
  
          const response = await axios.post(
            `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/interface/historicaldata`,
            requestBody
          );
  
          setHistoricalData(response);
          toast.success("Data refreshed successfully");
        } catch (error) {
          console.error("Error fetching device status:", error);
          toast.error("Failed to refresh data");
        }
      };
  
      fetchHistoricalData();
    }
  };

  const processedData = useMemo(() => {
    if (!historicalData?.interfaceStatistics) return {};
  
    const interfaceMap = new Map();
    
    historicalData.interfaceStatistics.forEach(stat => {
      if (!interfaceMap.has(stat.interfaceName)) {
        interfaceMap.set(stat.interfaceName, {
          timestamps: [],
          packetIn: [],
          packetOut: [],
          packetInError: [],
          packetOutError: [],
          packetInDiscard: [],
          packetOutDiscard: []
        });
      }
      
      const data = interfaceMap.get(stat.interfaceName);
      // Convert the timestamp to a proper Unix timestamp
      const timestamp = Math.floor(stat.timestamp);
      
      data.timestamps.push(timestamp);
      data.packetIn.push(stat.counter.packetIn || 0);
      data.packetOut.push(stat.counter.packetOut || 0);
      data.packetInError.push(stat.counter.packetInError || 0);
      data.packetOutError.push(stat.counter.packetOutError || 0);
      data.packetInDiscard.push(stat.counter.packetInDiscard || 0);
      data.packetOutDiscard.push(stat.counter.packetOutDiscard || 0);
    });
  
    return Object.fromEntries(interfaceMap);
  }, [historicalData]);

  const interfaceOptions = useMemo(() => {
    return interfaceStatisticsInfo
      .filter(item => item.isLicensed === true)
      .map(item => ({
        value: item.interfaceName,
        label: item.interfaceName
      }));
  }, [interfaceStatisticsInfo]);

  useEffect(() => {
    if (interfaceOptions.length > 0 && !selectedInterface) {
      setSelectedInterface(interfaceOptions[0].value);
    }
  }, [interfaceOptions]);

  const chartOptions = {
    chart: {
      type: 'area',
      height: 350,
      toolbar: {
        show: false
      },
      zoom: {
        enabled: true
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      width: 2
    },
    xaxis: {
      type: 'datetime',
      labels: {
        formatter: function(value) {
          // Convert the timestamp to local time
          const date = new Date(value);
          return moment(date).format('HH:mm:ss');
        },
        datetimeUTC: false // Important: Use local time
      },
      title: {
        text: 'Time'
      }
    },
    yaxis: {
      title: {
        text: 'Packets'
      }
    },
    tooltip: {
      x: {
        formatter: function(value) {
          return moment(new Date(value)).format('HH:mm:ss');
        }
      }
    }
  };
  
  // Update the chart data processing
  const chartData = useMemo(() => {
    if (!selectedInterface || !processedData[selectedInterface]) return { series: [] };
  
    const data = processedData[selectedInterface];
    
    // Create sorted data points
    const sortedData = data.timestamps.map((timestamp, index) => ({
      timestamp: timestamp,
      packetIn: data.packetIn[index],
      packetOut: data.packetOut[index],
      packetInError: data.packetInError[index],
      packetOutError: data.packetOutError[index],
      packetInDiscard: data.packetInDiscard[index],
      packetOutDiscard: data.packetOutDiscard[index]
    })).sort((a, b) => a.timestamp - b.timestamp);
  
    return {
      series: [
        {
          name: 'Packets In',
          data: sortedData.map(point => ({
            x: new Date(point.timestamp * 1000).getTime(),
            y: point.packetIn
          }))
        },
        {
          name: 'Packets Out',
          data: sortedData.map(point => ({
            x: new Date(point.timestamp * 1000).getTime(),
            y: point.packetOut
          }))
        },
        {
          name: 'Packets In Error',
          data: sortedData.map(point => ({
            x: new Date(point.timestamp * 1000).getTime(),
            y: point.packetInError
          }))
        },
        {
          name: 'Packets Out Error',
          data: sortedData.map(point => ({
            x: new Date(point.timestamp * 1000).getTime(),
            y: point.packetOutError
          }))
        },
        {
          name: 'Packets In Discard',
          data: sortedData.map(point => ({
            x: new Date(point.timestamp * 1000).getTime(),
            y: point.packetInDiscard
          }))
        },
        {
          name: 'Packets Out Discard',
          data: sortedData.map(point => ({
            x: new Date(point.timestamp * 1000).getTime(),
            y: point.packetOutDiscard
          }))   
        }
      ]
    };
  }, [selectedInterface, processedData]);
  return (
    <Container fluid>
      <Row>
        <Col lg="12" xl="12">
          <Card className="card-stats mb-4 mb-xl-3">
            <CardBody>
              <Row>
                <Col>
                  <CardTitle tag="h5" className="text-muted mb-3">
                    Traffic Statistics
                  </CardTitle>
                </Col>
              </Row>
              <div className="d-flex align-items-center mb-4 justify-content-between">
      <div className="d-flex align-items-center">
        <Select
          options={interfaceOptions}
          value={interfaceOptions.find(opt => opt.value === selectedInterface)}
          onChange={(option) => setSelectedInterface(option.value)}
          placeholder="Select Interface..."
          styles={{
            container: (base) => ({
              ...base,
              width: '200px',
            }),
          }}
        />
        <div className="ms-4">
          <select
            className="form-select"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            style={{ width: '120px' }}
          >
            <option value="all">All time</option>
            <option value="1">1 min</option>
            <option value="5">5 mins</option>
            <option value="15">15 mins</option>
            <option value="30">30 mins</option>
            <option value="60">60 mins</option>
          </select>
        </div>
      </div>
      <div>
        <button
          type="button"
          className="btn btn-soft-primary btn-icon waves-effect waves-light"
          id="refreshChart"
          onClick={refreshData}
          title="Refresh Data"
        >
          <i className="ri-refresh-line"></i>
        </button>
        <UncontrolledTooltip placement="bottom" target="refreshChart">
          Refresh Chart Data
        </UncontrolledTooltip>
      </div>
    </div>
              {selectedInterface && (
                <ReactApexChart
                  options={chartOptions}
                  series={chartData.series}
                  type="area"
                  height={350}
                />
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col lg={12}>
          <Card>
            <CardHeader>
              <h4 className="card-title mb-0">Interface Counter Stats</h4>
              {systemtrafficLoading ? <Loadersm /> : null}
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
                  onClick={() => dispatch(deleteDeviceStatsInfoAction(deviceIpAddress))}
                >
                  Clear Stats
                </button>
                <button
                  type="button"
                  className="btn btn-success btn-icon waves-effect waves-light layout-rightside-btn"
                  id="refreshstats"
                  onClick={() => dispatch(getDeviceStatsInfoAction(deviceIpAddress))}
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
                            <td className="fw-medium">
                              <span className="badge fs-14 bg-success">
                                {item.interfaceName}
                              </span>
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
};

export default TrafficStats;