import React, { useEffect, useState, useMemo } from "react";
import ReactApexChart from "react-apexcharts";
import moment from "moment";
import Select from "react-select";
import { Card, CardBody, CardTitle, Row, Col } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";
import { DOMAIN, PORT_8081, PROTOCOL } from "../../helpers/url_helper";
import { getDeviceStatsInfoAction } from "../../store/DevicesList/action";
import Loadersm from "../../Components/Common/Loadersm";

const baseChartOptions = {
  chart: {
    height: 250,
    toolbar: { show: false },
    zoom: { enabled: false },
  },
  dataLabels: { enabled: false },
  stroke: {
    curve: "smooth",
    width: 2,
  },
  xaxis: {
    type: "datetime",
    labels: {
      formatter: (value) => moment(value).format("HH:mm:ss"),
      datetimeUTC: false,
      style: { fontSize: "10px" },
    },
    title: { text: "Time" },
  },
  yaxis: {
    labels: {
      formatter: (value) => value?.toFixed(0) || "0",
      style: { fontSize: "10px" },
    },
  },
  tooltip: {
    x: {
      formatter: (value) => moment(new Date(value)).format("HH:mm:ss"),
    },
  },
  legend: {
    position: "top",
    horizontalAlign: "right",
    fontSize: "11px",
    offsetY: -5,
  },
  noData: {
    text: "No Data Found",
    align: "center",
    verticalAlign: "middle",
    style: {
      fontSize: "12px",
      color: "#666",
    },
  },
};

const IndividualGraph = ({ title, renderChart, deviceId }) => {
  const dispatch = useDispatch();
  const [timeRange, setTimeRange] = useState("60");
  const [historicalData, setHistoricalData] = useState(null);
  const [selectedInterface, setSelectedInterface] = useState(null);

  const devicestatsdata = useSelector(
    (state) => state.DevicesListData.devicestatsdata
  );
  const systemtrafficLoading = useSelector(
    (state) => state?.DevicesListData?.systemtrafficLoading
  );

  const interfaceOptions = useMemo(() => {
    const info = [];
    if (devicestatsdata?.interfaceStatistics) {
      for (const key in devicestatsdata.interfaceStatistics) {
        if (devicestatsdata.interfaceStatistics[key].isLicensed) {
          info.push({
            value: devicestatsdata.interfaceStatistics[key].interfaceName,
            label: devicestatsdata.interfaceStatistics[key].interfaceName,
          });
        }
      }
    }
    return info;
  }, [devicestatsdata]);

  useEffect(() => {
    if (interfaceOptions.length > 0 && !selectedInterface) {
      setSelectedInterface(interfaceOptions[0].value);
    }
  }, [interfaceOptions, selectedInterface]);

  useEffect(() => {
    dispatch(getDeviceStatsInfoAction(deviceId));
    const interval = setInterval(() => {
      dispatch(getDeviceStatsInfoAction(deviceId));
    }, 15000);
    return () => clearInterval(interval);
  }, [dispatch, deviceId]);

  useEffect(() => {
    const fetchHistoricalData = async () => {
      if (!selectedInterface) return;

      try {
        const response = await axios.post(
          `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/interface/historicaldata`,
          {
            deviceId: deviceId,
            filterBy: timeRange === "all" ? null : timeRange,
            name: selectedInterface,
          }
        );
        setHistoricalData(response);
      } catch (error) {
        console.error("Error fetching historical data:", error);
        toast.error("Failed to fetch historical data");
      }
    };

    fetchHistoricalData();
    const intervalId = setInterval(fetchHistoricalData, 30000);
    return () => clearInterval(intervalId);
  }, [deviceId, selectedInterface, timeRange]);

  const processedData = useMemo(() => {
    if (!historicalData?.interfaceStatistics) return [];

    return historicalData.interfaceStatistics
      .filter((stat) => stat.interfaceName === selectedInterface)
      .map((stat) => ({
        timestamp: stat.timestamp * 1000,
        packetIn: stat.counter.packetIn || 0,
        packetOut: stat.counter.packetOut || 0,
        packetInError: stat.counter.packetInError || 0,
        packetOutError: stat.counter.packetOutError || 0,
        packetInDiscard: stat.counter.packetInDiscard || 0,
        packetOutDiscard: stat.counter.packetOutDiscard || 0,
      }))
      .sort((a, b) => a.timestamp - b.timestamp);
  }, [historicalData, selectedInterface]);

  const refreshData = async () => {
    if (!selectedInterface) return;
    try {
      const response = await axios.post(
        `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/interface/historicaldata`,
        {
          deviceId,
          filterBy: timeRange === "all" ? null : timeRange,
          name: selectedInterface,
        }
      );
      setHistoricalData(response);
    } catch (error) {
      console.error("Error refreshing data:", error);
    }
  };

  return (
    <Card>
      <CardBody>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <CardTitle tag="h6">
            {title}
            {systemtrafficLoading && <Loadersm />}
          </CardTitle>
          <div className="d-flex gap-2 align-items-center">
            <Select
              options={interfaceOptions}
              value={interfaceOptions.find(
                (opt) => opt.value === selectedInterface
              )}
              onChange={(option) => setSelectedInterface(option.value)}
              placeholder="Select"
              styles={{
                container: (base) => ({
                  ...base,
                  width: "120px",
                }),
                control: (base) => ({
                  ...base,
                  minHeight: "30px",
                  height: "30px",
                  fontSize: "11px",
                  borderRadius: "0.25rem",
                }),
                valueContainer: (base) => ({
                  ...base,
                  height: "30px",
                  padding: "0 6px",
                }),
                input: (base) => ({
                  ...base,
                  margin: "0",
                  padding: "0",
                }),
                singleValue: (base) => ({
                  ...base,
                  margin: "0",
                  padding: "0",
                  lineHeight: "28px",
                }),
                indicatorsContainer: (base) => ({
                  ...base,
                  height: "28px",
                }),
                dropdownIndicator: (base) => ({
                  ...base,
                  padding: "4px",
                }),
                menu: (base) => ({
                  ...base,
                  fontSize: "11px",
                }),
                option: (base) => ({
                  ...base,
                  fontSize: "11px",
                  padding: "4px 8px",
                }),
              }}
            />
            <select
              className="form-select form-select-sm"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              style={{
                width: "110px",
                height: "30px",
                fontSize: "11px",
                padding: "0 24px 0 6px", // Adjusted padding for the dropdown arrow
                lineHeight: "28px",
              }}
            >
              <option value="all">All time</option>
              <option value="1">1 min</option>
              <option value="5">5 mins</option>
              <option value="15">15 mins</option>
              <option value="30">30 mins</option>
              <option value="60">60 mins</option>
            </select>
            <button
              type="button"
              className="btn btn-soft-primary btn-icon waves-effect waves-light p-0"
              onClick={refreshData}
              disabled={!selectedInterface}
              style={{
                width: "30px",
                height: "30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <i className="ri-refresh-line" style={{ fontSize: "14px" }}></i>
            </button>
          </div>
        </div>
        {renderChart(processedData)}
      </CardBody>
    </Card>
  );
};

const TrafficChart = ({ deviceId }) => {
  return (
    <Card className="card-stats mb-4 mb-xl-3">
      <CardBody>
        <Row>
          <Col>
            <CardTitle tag="h5" className="text-muted mb-3">
              Traffic Statistics
            </CardTitle>
          </Col>
        </Row>

        <Row>
          {/* Overall Packet Flow */}
          <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="Overall Packet Flow"
              renderChart={(data) => (
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      ...baseChartOptions.chart,
                      type: "area",
                      stacked: true,
                    },
                    fill: {
                      type: "gradient",
                      gradient: {
                        opacityFrom: 0.6,
                        opacityTo: 0.8,
                      },
                    },
                  }}
                  series={[
                    {
                      name: "Packets In",
                      data: data.map((point) => ({
                        x: point.timestamp,
                        y: point.packetIn,
                      })),
                    },
                    {
                      name: "Packets Out",
                      data: data.map((point) => ({
                        x: point.timestamp,
                        y: point.packetOut,
                      })),
                    },
                  ]}
                  type="area"
                  height={250}
                />
              )}
            />
          </Col>

          {/* Error Analysis */}
          <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="Error Analysis"
              renderChart={(data) => (
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      ...baseChartOptions.chart,
                      type: "bar",
                      stacked: true,
                    },
                    plotOptions: {
                      bar: {
                        horizontal: false,
                        columnWidth: "55%",
                        endingShape: "rounded",
                      },
                    },
                  }}
                  series={[
                    {
                      name: "Packets In Error",
                      data: data.map((point) => ({
                        x: point.timestamp,
                        y: point.packetInError,
                      })),
                    },
                    {
                      name: "Packets Out Error",
                      data: data.map((point) => ({
                        x: point.timestamp,
                        y: point.packetOutError,
                      })),
                    },
                  ]}
                  type="bar"
                  height={250}
                />
              )}
            />
          </Col>

          {/* Discard Analysis */}
          <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="Discard Analysis"
              renderChart={(data) => (
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      ...baseChartOptions.chart,
                      type: "line",
                    },
                  }}
                  series={[
                    {
                      name: "Packets In Discard",
                      data: data.map((point) => ({
                        x: point.timestamp,
                        y: point.packetInDiscard,
                      })),
                    },
                    {
                      name: "Packets Out Discard",
                      data: data.map((point) => ({
                        x: point.timestamp,
                        y: point.packetOutDiscard,
                      })),
                    },
                  ]}
                  type="line"
                  height={250}
                />
              )}
            />
          </Col>

          {/* Success Rate Analysis */}
          <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="Success Rate Analysis"
              renderChart={(data) => (
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      ...baseChartOptions.chart,
                      type: "line",
                    },
                    yaxis: {
                      ...baseChartOptions.yaxis,
                      max: 100,
                      labels: {
                        formatter: (value) => `${value.toFixed(2)}%`,
                      },
                    },
                  }}
                  series={[
                    {
                      name: "Success Rate",
                      data: data.map((point) => ({
                        x: point.timestamp,
                        y:
                          point.packetIn > 0
                            ? ((point.packetIn -
                                point.packetInError -
                                point.packetInDiscard) /
                                point.packetIn) *
                              100
                            : 0,
                      })),
                    },
                  ]}
                  type="line"
                  height={250}
                />
              )}
            />
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};

export default TrafficChart;
