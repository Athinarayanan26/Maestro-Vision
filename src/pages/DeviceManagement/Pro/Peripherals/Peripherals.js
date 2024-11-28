import React from "react";
import { Row, Col, Card, CardHeader, Table, Button, ButtonGroup, Spinner } from "reactstrap";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import Chart from "react-apexcharts";
import NoDataFound from "../NoData";

const Systemstatus = () => {
    document.title = "MV-NMS | Peripherals";
    const deviceIpAddress = useParams().id;
    const [systemStatus, setSystemStatus] = useState(null);
    const [historicalData, setHistoricalData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [timeFilters, setTimeFilters] = useState({
        CPU: 60,
        Disk: 60,
        Memory: 60
    });
    
    const [viewModes, setViewModes] = useState({
        CPU: "table",
        Disk: "table",
        Memory: "table"
    });

    const timeFilterOptions = [
        {value: null, label: 'All time'},
        { value: 5, label: '5 min' },
        { value: 10, label: '10 min' },
        { value: 15, label: '15 min' },
        { value: 30, label: '30 min' },
        { value: 60, label: '60 min' },
    ];
    const [maxDataPoints] = useState(100);

    useEffect(() => {
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/status`, {
            deviceId: deviceIpAddress,
            
        })
        .then(response => {
            setSystemStatus(response);
        })
        .catch(error => {
            console.error("There was an error fetching the system status!", error);
        })
        .finally(() => {
            setLoading(false);
        });
    }, [deviceIpAddress]);

    useEffect(() => {
        const fetchHistoricalData = () => {
            axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/status/historicaldata`, {
                deviceId: deviceIpAddress,
                filterBy: Math.max(...Object.values(timeFilters)) // Use maximum time filter to fetch all needed data

            })
            .then(response => {
                if (!Array.isArray(response)) {
                    console.warn("Received invalid historical data format:", response);
                    return;
                }
    
                setHistoricalData(prevData => {
                    const lastTimestamp = prevData[prevData.length - 1]?.Timestamp;
                    const newDataPoints = response.filter(
                        point => !lastTimestamp || point.Timestamp > lastTimestamp
                    );
                    const combinedData = [...prevData, ...newDataPoints];
                    return combinedData.slice(-maxDataPoints);
                });
            })
            .catch(error => {
                console.error("Error fetching historical data:", error);
            });
        };
    
        // Initial fetch
        fetchHistoricalData();
    
        // Set up polling interval
        const intervalId = setInterval(fetchHistoricalData, 60000); // Poll every minute
    
        // Cleanup function
        return () => {
       
            clearInterval(intervalId);
        };
    }, [deviceIpAddress, timeFilters, maxDataPoints]);

    const setViewMode = (section, mode) => {
        setViewModes(prevModes => ({
            ...prevModes,
            [section]: mode
        }));
    };

    const TimeFilterDropdown = ({ section }) => (
        <div className="d-flex justify-content-end mb-3">
            <select 
                className="form-select" 
                style={{ width: 'auto' }}
                value={timeFilters[section]}
                onChange={(e) => setTimeFilters(prev => ({
                    ...prev,
                    [section]: Number(e.target.value)
                }))}
            >
                {timeFilterOptions.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );


    const filterDataByTime = (data, section) => {
        if (!timeFilters[section]) return data; // Return all data if filter is null (All time)
        
        const cutoffTime = Date.now() / 1000 - (timeFilters[section] * 60);
        return data.filter(item => item.Timestamp >= cutoffTime);
    };
   
    const renderCPUChart = () => {
        const filteredData = filterDataByTime(historicalData, 'CPU');

        const options = {
            chart: {
                type: 'line',
                height: 450,
                stacked: false,
                toolbar: { show: false },
                animations: {
                    enabled: true,
                    easing: 'linear',
                  
                }
            },
            stroke: {          // Added stroke configuration
                curve: 'smooth',
                width: 2
            },
            plotOptions: {
                bar: {
                    horizontal: true,
                    columnWidth: '70%',
                    distributed: false,
                }
            },
            xaxis: {
                type: 'datetime',
                categories: filteredData.map(item => new Date(item.Timestamp * 1000).getTime()),
                labels: {
                    formatter: function(value) {
                        return new Date(value).toLocaleTimeString();
                    },
                    datetimeUTC: false
                },
                title: {
                    text: 'Time'
                }
            },
            yaxis: {
                max: 100,
                min: 0,
                tickAmount: 5,
                title: {
                    text: 'CPU Usage (%)'
                }
            },
            grid: {
                show: true,        // Show grid lines
                xaxis: {
                    lines: {
                        show: true
                    }
                },
                yaxis: {
                    lines: {
                        show: true
                    }
                }
            },
            legend: {
                position: 'right',
                fontSize: '12px',
                height: 230,
                offsetY: 50,
                markers: {
                    width: 12,
                    height: 12,
                }
            },
            dataLabels: {
                enabled: false
            },
            tooltip: {
                enabled: true,
                shared: true,  // Changed to true
                intersect: false,  // Added this
                followCursor: true,
                x: {
                    show: true,
                    format: 'HH:mm:ss'
                },
                y: {
                    formatter: function(value) {
                        if (value === null || value === undefined) return '0%';
                        return (Math.round(value * 10) / 10) + '%';  // Alternative to toFixed
                    }
                },
                marker: {
                    show: true
                },
                items: {
                    display: 'flex',
                },
                fixed: {
                    enabled: false
                },
                style: {
                    fontSize: '12px',
                    fontFamily: undefined
                },
                onDatasetHover: {
                    highlightDataSeries: true,
                }
            },
            noData: {
                text: 'No Data Available',
                align: 'center',
                verticalAlign: 'middle',
                style: {
                    fontSize: '20px',
                    color: '#666'
                }
            },
            colors: [
                '#008FFB', '#00E396', '#FEB019', '#FF4560', 
                '#775DD0', '#3F51B5', '#E91E63', '#546E7A',
                '#26A69A', '#D10CE8', '#6B8E23', '#FF6B6B',
                '#4B0082', '#40E0D0', '#9370DB', '#FF8C00',
                '#20B2AA', '#FF69B4', '#00CED1', '#FF7F50',
                '#BA55D3', '#32CD32', '#DB7093', '#FF4500'
            ]
        };
    
        const series = filteredData.length > 0
        ? [
            // Individual cores
            ...Array.from({ length: 24 }, (_, i) => ({
                name: `Core ${i}`,
                data: filteredData.map(item => parseFloat(item.CPU[i.toString()] || 0))
            })),
            // Worker CPU
            {
                name: 'Worker CPU',
                data: filteredData.map(item => parseFloat(item.CPU['Worker Cpu'] || 0))
            }
        ]
        : [{ name: 'CPU', data: [] }];
    
        return (
            <div className="p-3">
                <TimeFilterDropdown section="CPU"/>
                <Chart 
                    options={options} 
                    series={series} 
                    type="line" 
                    height={450} 
                />
            </div>
        );
    };
    

    const renderDiskChart = () => {
        const filteredData = filterDataByTime(historicalData, 'Disk');

        const options = {
            chart: {
                type: 'line',
                height: 350,
                toolbar: { show: false },
                animations: {
                    enabled: true,
                    easing: 'linear',
                    dynamicAnimation: {
                        speed: 1000
                    }
                }
            },
            stroke: {          // Added stroke configuration
                curve: 'smooth',
                width: 2
            },
            xaxis: {
                title:'Time',
                type: 'datetime',
                categories: filteredData.map(item => new Date(item.Timestamp * 1000).getTime()),
                labels: {
                    formatter: function(value) {
                        return new Date(value).toLocaleTimeString();
                    },
                    datetimeUTC: false
                },
                title: {
                    text: 'Time'
                }
            },
            yaxis: {
                max: 100,
                min: 0,
                tickAmount: 5,
                title: {
                    text: 'Disk Usage (%)'
                }
            },
            grid: {
                show: true,
                xaxis: {
                    lines: {
                        show: true
                    }
                },
                yaxis: {
                    lines: {
                        show: true
                    }
                }
            },
            
            legend: {
                position: 'right'
            },
            noData: {
                text: 'No Data Available',
                align: 'center',
                verticalAlign: 'middle',
                style: {
                    fontSize: '20px',
                    color: '#666'
                }
            }
        };
    
        const series = !filteredData.length ? [{ name: 'Disk', data: [] }] :
            Object.keys(filteredData[0]?.Disk || {}).map(device => ({
                name: device,
                data: filteredData.map(item => parseFloat(item.Disk[device].Usage))
            }));
    
        return (
            <div className="p-3">
                <TimeFilterDropdown section="Disk" />
                <Chart options={options} series={series} type="line" height={350} />
            </div>
        );
    };
    
    const renderMemoryChart = () => {
        const filteredData = filterDataByTime(historicalData, 'Memory');

        const options = {
            chart: {
                type: 'line',
                height: 350,
                toolbar: { show: false },
                animations: {
                    enabled: true
                }
            },
            stroke: {          // Added stroke configuration
                curve: 'smooth',
                width: 2
            },
            xaxis: {
                type: 'datetime',
                categories: filteredData.map(item => new Date(item.Timestamp * 1000).getTime()),
                labels: {
                    formatter: function(value) {
                        return new Date(value).toLocaleTimeString();
                    },
                    datetimeUTC: false
                },
                title: {
                    text: 'Time'
                }
                
            },
            yaxis: {
                max: 100,
                min: 0,
                tickAmount: 5,
                title: {
                    text: 'Memory Usage (%)'
                }
            },
            grid: {
                show: true,
                xaxis: {
                    lines: {
                        show: true
                    }
                },
                yaxis: {
                    lines: {
                        show: true
                    }
                }
            },
            legend: {
                position: 'right'
            },
            noData: {
                text: 'No Data Available',
                align: 'center',
                verticalAlign: 'middle',
                style: {
                    fontSize: '20px',
                    color: '#666'
                }
            }
        };
    
        const series = !filteredData.length ? [{ name: 'Memory', data: [] }] : [
            {
                name: 'RAM',
                data: filteredData.map(item => parseFloat(item.Memory.Usage))
            },
            {
                name: 'Swap',
                data: filteredData.map(item => parseFloat(item.Memory.swap.Usage))
            }
        ];
    
        return (
            <div className="p-3">
                <TimeFilterDropdown section="Memory" />
                <Chart options={options} series={series} type="line" height={350} />
            </div>
        );
    };

    const renderCPUTable = (data) => {
        const cores = Object.entries(data).filter(([key]) => key !== 'Worker Cpu');
        const workerCpu = data['Worker Cpu'];

        return (
            <Card>
                <CardHeader style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>CPU</span>
                    <ButtonGroup size="sm" className="btn-group-toggle">
                        <Button color={viewModes.CPU === "table" ? "primary" : "light"} onClick={() => setViewMode("CPU", "table")}><i className="ri-table-line"></i></Button>
                        <Button color={viewModes.CPU === "bar" ? "primary" : "light"} onClick={() => setViewMode("CPU", "bar")}><i className="ri-bar-chart-line"></i></Button>
                    </ButtonGroup>
                </CardHeader>
                {viewModes.CPU === "table" ? (
                    <div className="table-responsive">
                        <Table bordered className="table-striped">
                            <thead>
                                <tr>
                                    {cores.map(([core]) => (
                                        <th key={core}>{core}</th>
                                    ))}
                                    <th>Worker CPU</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    {cores.map(([_, usage]) => (
                                        <td key={_}>{parseFloat(usage).toFixed(1)}%</td>
                                    ))}
                                    <td>{parseFloat(workerCpu).toFixed(1)}%</td>
                                </tr>
                            </tbody>
                        </Table>
                    </div>
                ) : (
                    renderCPUChart()
                )}
            </Card>
        );
    };

    const renderDiskTable = (data) => {
        return (
            <Card>
                <CardHeader style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    Disk
                    <ButtonGroup size="sm" className="ml-2 btn-group-toggle align-items-end">
                        <Button color={viewModes.Disk === "table" ? "primary" : "light"} onClick={() => setViewMode("Disk", "table")}><i className="ri-table-line"></i></Button>
                        <Button color={viewModes.Disk === "bar" ? "primary" : "light"} onClick={() => setViewMode("Disk", "bar")}><i className="ri-bar-chart-line"></i></Button>
                    </ButtonGroup>
                </CardHeader>
                {viewModes.Disk === "table" ? (
                    <Table bordered className="table-striped">
                        <thead>
                            <tr>
                                <th>Device</th>
                                <th>Free (GB)</th>
                                <th>Total (GB)</th>
                                <th>Usage (%)</th>
                                <th>Used (GB)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.entries(data).map(([device, info]) => (
                                <tr key={device}>
                                    <td>{device}</td>
                                    <td>{(parseFloat(info.Free) / 1e9).toFixed(2)}</td>
                                    <td>{(parseFloat(info.Total) / 1e9).toFixed(2)}</td>
                                    <td>{parseFloat(info.Usage).toFixed(1)}</td>
                                    <td>{(parseFloat(info.Used) / 1e9).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                ) : (
                    renderDiskChart()
                )}
            </Card>
        );
    };

    const renderMemoryTable = (data) => {
        return (
            <Card>
                <CardHeader style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    Memory
                    <ButtonGroup size="sm" className="ml-2 btn-group-toggle align-items-end">
                        <Button color={viewModes.Memory === "table" ? "primary" : "light"} onClick={() => setViewMode("Memory", "table")}><i className="ri-table-line"/></Button>
                        <Button color={viewModes.Memory === "bar" ? "primary" : "light"} onClick={() => setViewMode("Memory", "bar")}><i className="ri-bar-chart-line"/></Button>
                    </ButtonGroup>
                </CardHeader>
                {viewModes.Memory === "table" ? (
                    <Table bordered className="table-striped">
                        <thead>
                            <tr>
                                <th>Type</th>
                                <th>Free (GB)</th>
                                <th>Total (GB)</th>
                                <th>Usage (%)</th>
                                <th>Used (GB)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>RAM</td>
                                <td>{(parseFloat(data.Free) / 1e9).toFixed(2)}</td>
                                <td>{(parseFloat(data.Total) / 1e9).toFixed(2)}</td>
                                <td>{parseFloat(data.Usage).toFixed(1)}</td>
                                <td>{(parseFloat(data.Used) / 1e9).toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td>Swap</td>
                                <td>{(parseFloat(data.swap.Free) / 1e9).toFixed(2)}</td>
                                <td>{(parseFloat(data.swap.Total) / 1e9).toFixed(2)}</td>
                                <td>{parseFloat(data.swap.Usage).toFixed(1)}</td>
                                <td>{(parseFloat(data.swap.Used) / 1e9).toFixed(2)}</td>
                            </tr>
                        </tbody>
                    </Table>
                ) : (
                     renderMemoryChart()
                )}
            </Card>
        );
    };

    if (loading) {
        return <div className="text-center"><Spinner /></div>;
    }

    if (!systemStatus) {
        return <NoDataFound />;
    }

    return ( 
        <Row>
            <Col lg={12}>
                {systemStatus?.CPU && systemStatus?.Disk && systemStatus?.Memory ? (
                    <>
                        {renderCPUTable(systemStatus.CPU)}
                        {renderDiskTable(systemStatus.Disk)}
                        {renderMemoryTable(systemStatus.Memory)}
                    </>
                ) : (
                    <NoDataFound />
                )}
            </Col>
        </Row>
    );
};

export default Systemstatus;