

import React, { useEffect, useState, useMemo,useRef } from 'react';
import ReactApexChart from 'react-apexcharts';
import moment from 'moment';
import Select from 'react-select';
import { UncontrolledTooltip, Card, CardBody, CardTitle, Row, Col, Spinner } from 'reactstrap';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'react-toastify';
import { DOMAIN, GET_INGRESS_GROUP_STATS_DATA, PORT_8081, PROTOCOL } from '../../../../helpers/url_helper';
import Loadersm from '../../../../Components/Common/Loadersm';
import { useDeviceManagement } from '../../../DeviceManagement/Context/DeviceManagementContext'
import { GET_INGRESS_GROUP_STATUS } from '../../../../helpers/url_helper';


// Base chart options used across all graphs
const baseChartOptions = {
  chart: {
    height: 250,
    toolbar: {
      show: false
    },
    zoom: { enabled: false }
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
      datetimeUTC: false,
      style: {
        fontSize: '10px'
      }
    },
    title: { text: 'Time' }
  },
  yaxis: {
    title: { text: 'Value' },
    labels: {
      formatter: function(value) {
        if (value === null || value === undefined) return '0';
        return typeof value === 'number' ? value.toFixed(0) : '0';
      },
      style: {
        fontSize: '10px'
      }
    }
  },
  tooltip: {
    x: {
      formatter: (value) => moment(new Date(value)).format('HH:mm:ss')
    }
  },
  legend: {
    position: 'top',
    horizontalAlign: 'right',
    fontSize: '11px',
    offsetY: -5
  },
  grid: {
    padding: {
      left: 10,
      right: 10
    }
  },
  noData: {
    text: 'No Data Found',
    align: 'center',
    verticalAlign: 'middle',
    style: {
      fontSize: '12px',
      color: '#666'
    }
  }
};

// Individual Graph Component
const IndividualGraph = ({ deviceId, title, renderChart }) => {
  const [timeRange, setTimeRange] = useState('60');
  const [historicalData, setHistoricalData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedInterface, setSelectedInterface] = useState(null);
  const [ingressGroups, setIngressGroups] = useState([]);
  const intervalRef = useRef(null);

  const { arrowNavTab } = useDeviceManagement();




  useEffect(() => {
    const fetchIngressGroups = async () => {
      try {
        const response = await axios.post(GET_INGRESS_GROUP_STATS_DATA, { deviceId });
        if (response && response && response.Id) {
          // Extract ingress group IDs from the "Id" key
          const groups = Object.keys(response.Id).map((key) => ({
            value: key,
            label: key
          }));
          setIngressGroups(groups);
  
          // Set default selection if not already set
          if (!selectedInterface && groups.length > 0) {
            setSelectedInterface(groups[0].value);
          }
        }
      } catch (error) {
        console.error("Error fetching ingress groups:", error);
      }
    };
  
    if (deviceId) {
      fetchIngressGroups();
    }
  }, [deviceId, selectedInterface]);
  

 
  useEffect(() => {
    if (arrowNavTab !== 'overview') {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const fetchHistoricalData = async () => {
      console.log('fetchHistoricalData called with:', {
        deviceId,
        selectedInterface,
        timeRange,
        arrowNavTab
      });
    
      if (!selectedInterface) {
        console.log('No selectedInterface, returning early');
        return;
      }
      
      setLoading(true);
      try {
        console.log('Making API call to:', `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/historicaldata`);
        console.log('Request payload:', {
          deviceId: deviceId,
          filterBy: timeRange === 'all' ? null : timeRange,
          name: selectedInterface
        });
    
        const response = await axios.post(
          `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/historicaldata`,
          {
            deviceId: deviceId,
            filterBy: timeRange === 'all' ? null : timeRange,
            name: selectedInterface
          }
        );
        console.log('API Response:', response);
        setHistoricalData(response || []);
      } catch (err) {
        console.error("Error fetching historical data:", err);
      } finally {
        setLoading(false);
      }
    };    

    fetchHistoricalData();

    intervalRef.current = setInterval(fetchHistoricalData, 30000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [deviceId, selectedInterface, timeRange, arrowNavTab]);


  const refreshData = async () => {
    if (!selectedInterface) return;
    setLoading(true);
    try {
      const response = await axios.post(
        `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/historicaldata`,
        {
          deviceId,
          filterBy: timeRange === 'all' ? null : timeRange,
          name: selectedInterface
        }
      );
      setHistoricalData(response || []);
    } catch (error) {
      console.error("Error fetching historical data:", error);
    } finally {
      setLoading(false);
    }
  };

  const processedData = useMemo(() => {
    if (!historicalData?.length || !selectedInterface) {
      return [];
    }
  
    return historicalData
      .map(item => {
        const interfaceData = item['Interface Id']?.[selectedInterface];
        if (!interfaceData?.Timestamp) return null;
  
        return {
          timestamp: interfaceData.Timestamp * 1000,
          dropPackets: parseInt(interfaceData['Drop Packets']) || 0,
          inOctets: parseInt(interfaceData['In Octets']) || 0,
          outPPS: parseInt(interfaceData['Out PPS']) || 0,
          outPackets: parseInt(interfaceData['Out Packets']) || 0,
          inBPS: parseInt(interfaceData['In BPS']) || 0,
          inPackets: parseInt(interfaceData['In Packets']) || 0,
          rxMissPackets: parseInt(interfaceData['Rx Miss Packets']) || 0,
          ruleNotHitPackets: parseInt(interfaceData['Rule Not Hit Packets']) || 0,
          txErrorPackets: parseInt(interfaceData['TX Error Packets']) || 0,
          inPPS: parseInt(interfaceData['In PPS']) || 0,
          outBPS: parseInt(interfaceData['Out BPS']) || 0,
          outOctets: parseInt(interfaceData['Out Octets']) || 0,
          rxBrokenPackets: parseInt(interfaceData['Rx Broken Packets']) || 0
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.timestamp - b.timestamp);
  }, [historicalData, selectedInterface]);

  return (
    <Card>
      <CardBody>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <CardTitle tag="h6">
            {title}
            {loading && <Spinner />}
          </CardTitle>
          <div className="d-flex gap-2">
            <Select
              options={ingressGroups}
              value={ingressGroups.find(opt => opt.value === selectedInterface)}
              onChange={(option) => setSelectedInterface(option.value)}
              placeholder="Select"
              styles={{
                container: (base) => ({
                  ...base,
                  fontSize: '11px',
                  width: '120px', // Reduced from 150px
                }),
                control: (base) => ({
                  ...base,
                  fontSize: '11px',
                  minHeight: '30px', // Reduced height
                  height: '30px', // Explicit height
                }),
                valueContainer: (base) => ({
                  ...base,
                  fontSize: '11px',
                  height: '30px',
                  padding: '0 6px', // Reduced padding
                }),
                input: (base) => ({
                  ...base,
                  fontSize: '11px',
                  margin: '0px',
                }),
                indicatorsContainer: (base) => ({
                  ...base,
                  fontSize: '11px',
                  height: '30px',
                }),
                dropdownIndicator: (base) => ({
                  ...base,
                  fontSize: '11px',
                  padding: '4px', // Reduced padding
                }),
                clearIndicator: (base) => ({
                  ...base,
                  fontSize: '11px',
                  padding: '4px', // Reduced padding
                }),
              }}
              isDisabled={ingressGroups.length === 0}
            />
             <select
            className="form-select form-select-sm" // Added form-select-sm for smaller height
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            style={{ 
              width: '110px', // Reduced from 100px
              height: '30px', // Explicit height
              padding: '2px 20px 2px 6px', // Reduced padding
              fontSize: '11px', // Slightly smaller font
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
              className="btn btn-soft-primary btn-icon waves-effect waves-light"
              onClick={refreshData}
              disabled={!selectedInterface}
            >
              <i className="ri-refresh-line"></i>
            </button>
          </div>
        </div>
        {renderChart(processedData)}
      </CardBody>
    </Card>
  );
};

const HistoricalGraph = ({ deviceId }) => {
  return (
    <Card className="card-stats mb-4 mb-xl-3">
      <CardBody>
        <Row>
          <Col>
            <CardTitle tag="h5" className="text-muted mb-3">
              Ingress Group Statistics
            </CardTitle>
          </Col>
        </Row>

        <Row>
          {/* Packet Flow Overview */}
          <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="Packet Flow Overview"
              renderChart={(data) => (
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      ...baseChartOptions.chart,
                      type: 'area',
                      stacked: true
                    },
                    fill: {
                      type: 'gradient',
                      gradient: {
                        opacityFrom: 0.6,
                        opacityTo: 0.8,
                      }
                    }
                  }}
                  series={[
                    {
                      name: 'In Packets',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.inPackets
                      }))
                    },
                    {
                      name: 'Out Packets',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.outPackets
                      }))
                    }
                  ]}
                  type="area"
                  height={250}
                />
              )}
            />
          </Col>

          {/* Bandwidth Utilization */}
          <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="Bandwidth Utilization"
              renderChart={(data) => (
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      ...baseChartOptions.chart,
                      type: 'line'
                    },
                    markers: {
                      size: 4
                    }
                  }}
                  series={[
                    {
                      name: 'In BPS',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.inBPS
                      }))
                    },
                    {
                      name: 'Out BPS',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.outBPS
                      }))
                    }
                  ]}
                  type="line"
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
                      type: 'bar',
                      stacked: true
                    },
                    plotOptions: {
                      bar: {
                        horizontal: false,
                        columnWidth: '55%',
                        endingShape: 'rounded'
                      },
                    }
                  }}
                  series={[
                    {
                      name: 'TX Error Packets',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.txErrorPackets
                      }))
                    },
                    {
                      name: 'Rx Broken Packets',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.rxBrokenPackets
                      }))
                    },
                    {
                      name: 'Rx Miss Packets',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.rxMissPackets
                      }))
                    }
                  ]}
                  type="bar"
                  height={250}
                />
              )}
            />
          </Col>

          {/* Packet Drop Analysis */}
          <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="Packet Drop Analysis"
              renderChart={(data) => (
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      ...baseChartOptions.chart,
                      type: 'line'
                    },
                    markers: {
                      size: 4
                    },
                    colors: ['#008FFB']
                  }}
                  series={[
                    {
                      name: 'Drop Packets',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.dropPackets
                      }))
                    }
                  ]}
                  type="line"
                  height={250}
                />
              )}
            />
          </Col>

                    {/* PPS Analysis */}
                    <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="PPS Analysis"
              renderChart={(data) => (
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      ...baseChartOptions.chart,
                      type: 'line'
                    }
                  }}
                  series={[
                    {
                      name: 'In PPS',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.inPPS
                      }))
                    },
                    {
                      name: 'Out PPS',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.outPPS
                      }))
                    }
                  ]}
                  type="line"
                  height={250}
                />
              )}
            />
          </Col>

          {/* Octets Overview */}
          <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="Octets Overview"
              renderChart={(data) => (
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      ...baseChartOptions.chart,
                      type: 'line'
                    }
                  }}
                  series={[
                    {
                      name: 'In Octets',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.inOctets
                      }))
                    },
                    {
                      name: 'Out Octets',
                      data: data.map(point => ({
                        x: point.timestamp,
                        y: point.outOctets
                      }))
                    }
                  ]}
                  type="line"
                  height={250}
                />
              )}
            />
          </Col>

          {/* Rule Hits Analysis */}
          <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="Rule Hits Analysis"
              renderChart={(data) => (
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      type: 'pie'
                    },
                    labels: ['Rule Hit Packets', 'Rule Not Hit Packets']
                  }}
                  series={[
                    data.reduce((sum, point) => sum + (point.inPackets - point.ruleNotHitPackets), 0),
                    data.reduce((sum, point) => sum + point.ruleNotHitPackets, 0)
                  ]}
                  type="pie"
                  height={250}
                />
              )}
            />
          </Col>

          {/* Performance Gauge */}
          <Col md={6} className="mb-4">
            <IndividualGraph
              deviceId={deviceId}
              title="Current Bandwidth Usage"
              renderChart={(data) => (
                
                <ReactApexChart
                  options={{
                    ...baseChartOptions,
                    chart: {
                      type: 'radialBar'
                    },
                    plotOptions: {
                      radialBar: {
                        startAngle: -135,
                        endAngle: 135,
                        dataLabels: {
                          name: { show: true },
                          value: { 
                            formatter: function(val) {
                              return val + " Mbps";
                            }
                          }
                        }
                      }
                    },
                    labels: ['Current BPS']
                  }}
                  series={[
                    Math.round(
                      (data[data.length - 1]?.inBPS || 0) / 1000000 * 100
                    ) / 100
                  ]}
                  type="radialBar"
                  height={400}
                />
              )}
            />
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};

export default HistoricalGraph;