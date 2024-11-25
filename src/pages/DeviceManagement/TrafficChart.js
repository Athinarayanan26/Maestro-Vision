import React, { useEffect, useState, useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import moment from 'moment';
import Select from 'react-select';
import { UncontrolledTooltip, Card, CardBody, CardTitle, Row, Col } from 'reactstrap';
import axios from 'axios';
import { toast } from 'react-toastify';
import { DOMAIN, PORT_8081, PROTOCOL } from '../../helpers/url_helper';
import { useSelector, useDispatch } from 'react-redux';
import { getDeviceStatsInfoAction } from '../../store/DevicesList/action';
import Loadersm from '../../Components/Common/Loadersm';

const TrafficChart = ({ deviceId }) => {
  const dispatch = useDispatch();
  const [timeRange, setTimeRange] = useState('60');
  const [historicalData, setHistoricalData] = useState(null);
  const [selectedInterface, setSelectedInterface] = useState(null);

  // Get data from Redux store
  const devicestatsdata = useSelector((state) => state.DevicesListData.devicestatsdata);
  const { systemtrafficLoading } = useSelector((state) => ({
    systemtrafficLoading: state?.DevicesListData?.systemtrafficLoading,
  }));

  // Initial data fetch
  useEffect(() => {
    dispatch(getDeviceStatsInfoAction(deviceId));
    const interval = setInterval(() => {
      dispatch(getDeviceStatsInfoAction(deviceId));
    }, 15000);
    return () => clearInterval(interval);
  }, [dispatch, deviceId]);

  // Process interface statistics
  const interfaceStatisticsInfo = useMemo(() => {
    const info = [];
    if (devicestatsdata?.interfaceStatistics) {
      for (const key in devicestatsdata.interfaceStatistics) {
        info.push(devicestatsdata.interfaceStatistics[key]);
      }
    }
    return info;
  }, [devicestatsdata]);

  // Create interface options
  const interfaceOptions = useMemo(() => {
    return interfaceStatisticsInfo
      .filter(item => item.isLicensed === true)
      .map(item => ({
        value: item.interfaceName,
        label: item.interfaceName
      }));
  }, [interfaceStatisticsInfo]);

  // Set default interface
  useEffect(() => {
    if (interfaceOptions.length > 0 && !selectedInterface) {
      setSelectedInterface(interfaceOptions[0].value);
    }
  }, [interfaceOptions, selectedInterface]);

  // Debug logging
  useEffect(() => {
    console.log('Device Stats Data:', devicestatsdata);
    console.log('Interface Statistics Info:', interfaceStatisticsInfo);
    console.log('Interface Options:', interfaceOptions);
  }, [devicestatsdata, interfaceStatisticsInfo, interfaceOptions]);

  // Fetch historical data
  useEffect(() => {
    const fetchHistoricalData = async () => {
      if (!selectedInterface) return;

      try {
        const requestBody = {
          deviceId: deviceId,
          filterBy: timeRange === 'all' ? null : timeRange,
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
  }, [deviceId, timeRange, selectedInterface]);

  const refreshData = async () => {
    if (!selectedInterface) return;
    
    try {
      const requestBody = {
        deviceId: deviceId,
        filterBy: timeRange === 'all' ? null : timeRange,
        name: selectedInterface
      };

      const response = await axios.post(
        `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/interface/historicaldata`,
        requestBody
      );

      setHistoricalData(response);
    
    } catch (error) {
      console.error("Error fetching device status:", error);
      toast.error("Failed to refresh data");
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

  const chartOptions = {
    chart: {
      type: 'line',
      height: 350,
      toolbar: { show: false },
      zoom: { enabled: true },
      
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: 'smooth',
      width: 2
    },
    xaxis: {
      type: 'datetime',
      labels: {
        formatter: (value) => moment(value).format('HH:mm:ss'),
        datetimeUTC: false
      },
      title: { text: 'Time' }
    },
    yaxis: {
      title: { text: 'Packets' },
      labels: {
        formatter: (value) => {
          return value != null ? value.toFixed(0) : '0'
        }
      }
    },
    tooltip: {
      x: {
        formatter: (value) => moment(new Date(value)).format('HH:mm:ss')
      }
    },
    colors: ['#008FFB', '#00E396', '#FEB019', '#FF4560', '#775DD0', '#4CAF50'],
    legend: {
      position: 'bottom',
      horizontalAlign: 'center'
    },
    noData: {
      text: 'No Data Found',
      align: 'center',
      verticalAlign: 'middle',
      offsetY: -50,  // This will move the message up by 50 pixels
      style: {
        fontSize: '16px',
        color: '#666'
      }
    },
  };

  const chartData = useMemo(() => {
    if (!selectedInterface || !processedData[selectedInterface]) return { series: [] };
  
    const data = processedData[selectedInterface];
    
    const sortedData = data.timestamps.map((timestamp, index) => ({
      timestamp,
      packetIn: data.packetIn[index],
      packetOut: data.packetOut[index],
      packetInError: data.packetInError[index],
      packetOutError: data.packetOutError[index],
      packetInDiscard: data.packetInDiscard[index],
      packetOutDiscard: data.packetOutDiscard[index]
    })).sort((a, b) => a.timestamp - b.timestamp);
  
    const hasData = sortedData.length > 0;

    return {
      series: hasData ? [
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
      ] : []
    };
  }, [selectedInterface, processedData]);

  return (
    <Card className="card-stats mb-4 mb-xl-3">
      <CardBody>
        <Row>
          <Col>
            <CardTitle tag="h5" className="text-muted mb-3">
              Traffic Statistics
              {systemtrafficLoading && <Loadersm />}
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
              isDisabled={interfaceOptions.length === 0}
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
              disabled={!selectedInterface}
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
            type="line"
            height={350}
          />
        )}
      </CardBody>
    </Card>
  );
};

export default TrafficChart;