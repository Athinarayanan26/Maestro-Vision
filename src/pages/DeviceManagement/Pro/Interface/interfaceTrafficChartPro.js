import React, { useEffect, useState, useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import moment from 'moment';
import Select from 'react-select';
import { UncontrolledTooltip, Card, CardBody, CardTitle, Row, Col } from 'reactstrap';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'react-toastify';
import { DOMAIN, PORT_8081, PROTOCOL } from '../../../../helpers/url_helper';
import Loadersm from '../../../../Components/Common/Loadersm';

const HistoricalGraph = ({ deviceId }) => {
  const [timeRange, setTimeRange] = useState('60');
  const [historicalData, setHistoricalData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedInterface, setSelectedInterface] = useState(null);

  // Get interface data from Redux store
  const interfaceDataSet = useSelector(
    (state) => state.AdvancedPP_reducer?.pro_getinterfaceconfig
  );

  // Get interface list from Redux data
  const interfaces = useMemo(() => {
    if (!interfaceDataSet?.["Interface Id"]) return [];
    
    return Object.keys(interfaceDataSet["Interface Id"]).map(key => ({
      value: key,
      label: key
    }));
  }, [interfaceDataSet]);

  // Set first interface as default when data is loaded
  useEffect(() => {
    if (interfaces.length > 0 && !selectedInterface) {
      setSelectedInterface(interfaces[0].value);
    }
  }, [interfaces]);

  // Fetch historical data
  useEffect(() => {
    
    const fetchHistoricalData = async () => {
      if (!selectedInterface) return;
      
      setLoading(true);
      try {
        const response = await axios.post(
          `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/historicaldata`,
          {
            deviceId: deviceId,
            filterBy: timeRange === 'all' ? null : timeRange,
            name: selectedInterface
          }
        );
        setHistoricalData(response);
      } catch (err) { // Changed from error to err
        console.error("Error fetching historical data:", err);
        toast.error("Failed to fetch historical data");
      } finally {
        setLoading(false);
      }
    };
  
    fetchHistoricalData();
    const intervalId = setInterval(fetchHistoricalData, 30000);
    return () => clearInterval(intervalId);
  }, [deviceId, selectedInterface, timeRange]);

  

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
      setHistoricalData(response);
      toast.success("Data refreshed successfully");
    } catch (error) {
      console.error("Error fetching historical data:", error);
      toast.error("Failed to refresh data");
    } finally {
      setLoading(false);
    }
  };

  const processedData = useMemo(() => {
    
    if (!historicalData?.length || !selectedInterface) {
      return [];
    }
  
    const processed = historicalData
      .map(item => {
        // Update this line to access the data correctly
        const interfaceData = item['Interface Id']?.[selectedInterface];
        
        if (!interfaceData?.Timestamp) {
          return null;
        }
  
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
  
    return processed;
  }, [historicalData, selectedInterface]);
  
  const chartData = useMemo(() => {
    
    if (!processedData || processedData.length === 0)  {
      return { series: [] };
    }

    const hasNonZeroData = processedData.some(point => 
      Object.values(point).some(value => 
        typeof value === 'number' && value !== 0 && !isNaN(value)
      )
    );
  
    if (!hasNonZeroData) {
      return { series: [] };
    }
  
    const series = [
      {
        name: 'Drop Packets',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.dropPackets
        }))
      },
      {
        name: 'In Octets',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.inOctets
        }))
      },
      {
        name: 'Out PPS',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.outPPS
        }))
      },
      {
        name: 'Out Packets',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.outPackets
        }))
      },
      {
        name: 'In BPS',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.inBPS
        }))
      },
      {
        name: 'In Packets',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.inPackets
        }))
      },
      {
        name: 'Rx Miss Packets',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.rxMissPackets
        }))
      },
      {
        name: 'Rule Not Hit Packets',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.ruleNotHitPackets
        }))
      },
      {
        name: 'TX Error Packets',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.txErrorPackets
        }))
      },
      {
        name: 'In PPS',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.inPPS
        }))
      },
      {
        name: 'Out BPS',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.outBPS
        }))
      },
      {
        name: 'Out Octets',
        data: processedData.map(point => ({ 
          x: point.timestamp,
          y: point.outOctets
        }))
      },
      {
        name: 'Rx Broken Packets',
        data: processedData.map(point => ({
          x: point.timestamp,
          y: point.rxBrokenPackets
        }))
      }
    ];
  
    return { series };
  }, [processedData]);

  const chartOptions = {
    chart: {
      type: 'line',
      height: 500,
      toolbar: { show: false },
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
        datetimeUTC: false
      },
      title: { text: 'Time' }
    },
    yaxis: {
      title: { text: 'Value' },
      labels: {
        formatter: function(value) {
          // Add null check
          if (value === null || value === undefined) return '0';
          // Handle floating point numbers
          return typeof value === 'number' ? value.toFixed(0) : '0';
        }
      }
    },
    tooltip: {
      x: {
        formatter: (value) => moment(new Date(value)).format('HH:mm:ss')
      }
    },
    colors: [
      '#008FFB', '#00E396', '#FEB019', '#FF4560', '#775DD0', 
      '#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0',
      '#607D8B', '#F44336', '#3F51B5'
    ],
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

  return (
    <Card className="card-stats mb-4 mb-xl-3">
      <CardBody>
        <Row>
          <Col>
            <CardTitle tag="h5" className="text-muted mb-3">
              Interface Statistics
              {loading && <Loadersm />}
            </CardTitle>
          </Col>
        </Row>
        <div className="d-flex align-items-center mb-4 justify-content-between">
          <div className="d-flex align-items-center">
            <Select
              options={interfaces}
              value={interfaces.find(opt => opt.value === selectedInterface)}
              onChange={(option) => setSelectedInterface(option.value)}
              placeholder="Select Interface..."
              styles={{
                container: (base) => ({
                  ...base,
                  width: '200px',
                }),
              }}
              isDisabled={interfaces.length === 0}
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
            height={500}
          />
        )}
      </CardBody>
    </Card>
  );
};

export default HistoricalGraph;