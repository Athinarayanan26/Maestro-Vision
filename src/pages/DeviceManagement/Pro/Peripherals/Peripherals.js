import React from "react";
import { Row, Col, Card, CardHeader, Table, Button, ButtonGroup, Spinner } from "reactstrap";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import Chart from "react-apexcharts";
import NoDataFound from "../NoData";

const Systemstatus = () => {
    const deviceIpAddress = useParams().id;
    const [systemStatus, setSystemStatus] = useState(null);
    const [historicalData, setHistoricalData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [timeFilter, setTimeFilter] = useState(60);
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

    useEffect(() => {
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/status`, {
            deviceId: deviceIpAddress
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
                filterBy: timeFilter
            })
            .then(response => {
                setHistoricalData(response);
            })
            .catch(error => {
                console.error("Error fetching historical data:", error);
            });
        };

        fetchHistoricalData();
        const interval = setInterval(fetchHistoricalData, 60000);
        return () => clearInterval(interval);
    }, [deviceIpAddress, timeFilter]);

    const setViewMode = (section, mode) => {
        setViewModes(prevModes => ({
            ...prevModes,
            [section]: mode
        }));
    };

    const TimeFilterDropdown = () => (
        <div className="d-flex justify-content-end mb-3">
            <select 
                className="form-select" 
                style={{ width: 'auto' }}
                value={timeFilter}
                onChange={(e) => setTimeFilter(Number(e.target.value))}
            >
                {timeFilterOptions.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );

    // const renderCPUChart = () => {
  
    //     // Calculate average usage for groups of cores to reduce data points
    //     const groupSize = 4; // Group cores in sets of 4
    //     const groupedSeries = [];
        
    //     for (let i = 0; i < 24; i += groupSize) {
    //         const groupName = `Cores ${i}-${Math.min(i + groupSize - 1, 23)}`;
    //         const groupData = historicalData.map(item => {
    //             const coreValues = [];
    //             for (let j = i; j < Math.min(i + groupSize, 24); j++) {
    //                 coreValues.push(parseFloat(item.CPU[j.toString()]));
    //             }
    //             return (coreValues.reduce((a, b) => a + b, 0) / coreValues.length);
    //         });
            
    //         groupedSeries.push({
    //             name: groupName,
    //             data: groupData
    //         });
    //     }
    
    //     const options = {
    //         chart: {
    //             type: 'bar',
    //             height: 450, // Increased height
    //             stacked: false, // Changed to false for better visibility
    //             toolbar: { show: false },
    //         },
    //         plotOptions: {
    //             bar: {
    //                 horizontal: true, // Make bars horizontal
    //                 columnWidth: '70%',
    //                 distributed: false,
    //             }
    //         },
    //         xaxis: {
    //             categories: historicalData.map(item => 
    //                 new Date(item.Timestamp * 1000).toLocaleTimeString()
    //             ),
    //             title: {
    //                 text: 'CPU Usage (%)'
    //             }
    //         },
    //         yaxis: {
    //             max: 100,
            
    //         },
    //         legend: {
    //             position: 'right',
    //             fontSize: '12px',
    //             height: 230,
    //             offsetY: 50,
    //             markers: {
    //                 width: 12,
    //                 height: 12,
    //             }
    //         },
    //         dataLabels: {
    //             enabled: false // Disable data labels for cleaner look
    //         },
    //         noData: {
    //             text: 'No Data Available',
    //             align: 'center',
    //             verticalAlign: 'middle',
    //             style: {
    //                 fontSize: '20px'
    //             }
    //         },
            
            
    //         tooltip: {
    //             shared: true,
    //             intersect: false,
    //             y: {
    //                 formatter: function (val) {
    //                     return val.toFixed(1) + '%';
    //                 }
    //             }
    //         },
    //         colors: [
    //             '#008FFB', '#00E396', '#FEB019', '#FF4560', 
    //             '#775DD0', '#3F51B5'
    //         ]
    //     };

    //     const series = !historicalData.length ? [] : // Empty series if no data
    //     // Your existing series calculation
    //     Array.from({ length: 6 }, (_, i) => {
    //         const start = i * 4;
    //         return {
    //             name: `Cores ${start}-${Math.min(start + 3, 23)}`,
    //             data: historicalData.map(item => {
    //                 const coreValues = [];
    //                 for (let j = start; j < Math.min(start + 4, 24); j++) {
    //                     coreValues.push(parseFloat(item.CPU[j.toString()]));
    //                 }
    //                 return (coreValues.reduce((a, b) => a + b, 0) / coreValues.length);
    //             })
    //         };
    //     });
    
    //     return (
    //         <div className="p-3">
    //             <TimeFilterDropdown />
    //             <Chart 
    //                 options={options} 
    //                 series={groupedSeries} 
    //                 type="bar" 
    //                 height={450} 
    //             />
    //         </div>
    //     );

        
    // };

    const renderCPUChart = () => {
        const options = {
            chart: {
                type: 'bar',
                height: 450,
                stacked: false,
                toolbar: { show: false },
                animations: {
                    enabled: true
                }
            },
            plotOptions: {
                bar: {
                    horizontal: true,
                    columnWidth: '70%',
                    distributed: false,
                }
            },
            xaxis: {
                // Use actual timestamps when data exists, otherwise use empty category
                categories: historicalData.length > 0 
                    ? historicalData.map(item => new Date(item.Timestamp * 1000).toLocaleTimeString())
                    : [''],
                title: {
                    text: 'CPU Usage (%)'
                },
                min: 0,
                max: 100,
                tickAmount: 10,
                labels: {
                    show: true,
                    rotate: -45,
                    rotateAlways: false,
                    hideOverlappingLabels: true,
                    trim: false
                },
            },
            yaxis: {
                max: 100,
                labels: {
                    show: true,
                },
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
                '#775DD0', '#3F51B5', '#E91E63'
            ]
        };
    
        const series = historicalData.length > 0
        ? [
            // Core groups
            ...Array.from({ length: 6 }, (_, i) => {
                const start = i * 4;
                return {
                    name: `Cores ${start}-${Math.min(start + 3, 23)}`,
                    data: historicalData.map(item => {
                        const coreValues = [];
                        for (let j = start; j < Math.min(start + 4, 24); j++) {
                            coreValues.push(parseFloat(item.CPU[j.toString()]));
                        }
                        return (coreValues.reduce((a, b) => a + b, 0) / coreValues.length);
                    })
                };
            }),
            // Worker CPU
            {
                name: 'Worker CPU',
                data: historicalData.map(item => parseFloat(item.CPU['Worker Cpu']))
            }
        ]
        : [{ name: 'CPU', data: [] }];
    
        return (
            <div className="p-3">
                <TimeFilterDropdown />
                <Chart 
                    options={options} 
                    series={series} 
                    type="bar" 
                    height={450} 
                />
            </div>
        );
    };
    

    const renderDiskChart = () => {
        const options = {
            chart: {
                type: 'bar',
                height: 350,
                toolbar: { show: false },
                animations: {
                    enabled: true
                }
            },
            xaxis: {
                categories: historicalData.length > 0 
                    ? historicalData.map(item => new Date(item.Timestamp * 1000).toLocaleTimeString())
                    : [''],
                labels: {
                    show: true,
                    rotate: -45,
                    rotateAlways: false,
                    hideOverlappingLabels: true,
                    trim: false
                }
            },
            yaxis: {
                title: {
                    text: 'Disk Usage (%)'
                },
                labels: {
                    show: true,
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
    
        const series = !historicalData.length ? [{ name: 'Disk', data: [] }] :
            Object.keys(historicalData[0]?.Disk || {}).map(device => ({
                name: device,
                data: historicalData.map(item => parseFloat(item.Disk[device].Usage))
            }));
    
        return (
            <div className="p-3">
                <TimeFilterDropdown />
                <Chart options={options} series={series} type="bar" height={350} />
            </div>
        );
    };
    
    const renderMemoryChart = () => {
        const options = {
            chart: {
                type: 'bar',
                height: 350,
                toolbar: { show: false },
                animations: {
                    enabled: true
                }
            },
            xaxis: {
                categories: historicalData.length > 0 
                    ? historicalData.map(item => new Date(item.Timestamp * 1000).toLocaleTimeString())
                    : [''],
                labels: {
                    show: true,
                    rotate: -45,
                    rotateAlways: false,
                    hideOverlappingLabels: true,
                    trim: false
                }
            },
            yaxis: {
                title: {
                    text: 'Memory Usage (%)'
                },
                labels: {
                    show: true,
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
    
        const series = !historicalData.length ? [{ name: 'Memory', data: [] }] : [
            {
                name: 'RAM',
                data: historicalData.map(item => parseFloat(item.Memory.Usage))
            },
            {
                name: 'Swap',
                data: historicalData.map(item => parseFloat(item.Memory.swap.Usage))
            }
        ];
    
        return (
            <div className="p-3">
                <TimeFilterDropdown />
                <Chart options={options} series={series} type="bar" height={350} />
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