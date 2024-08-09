import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import SimpleBar from "simplebar-react";
import axios from "axios";
import { getInterfaceData } from "../../../../../store/Interfaces/action";
import { useAdvancedPacketBroker } from "../../../PacketBrokerNewDesign/PacketBrokerThreePane/Context/Context";
import { ReactComponent as Blue } from '../../../../../assets/images/packetbroker/blue.svg';
import { Input, Card, CardBody, FormGroup, Label, Input as ReactstrapInput, Button } from "reactstrap";
import { DOMAIN, PROTOCOL , PORT_8081 } from "../../../../../helpers/url_helper";

const InterfaceList = React.memo(function InterfaceList() {
    const {selectedDevice, setSelectedDevice, setDeviceId, allNodes, deviceId, removeInterfaceDuplicates } = useAdvancedPacketBroker();
    const [searchTerm, setSearchTerm] = useState("");
    const [deviceSearchTerm, setDeviceSearchTerm] = useState("");
    const [deviceList, setDeviceList] = useState([]);
    const [expandedDevices, setExpandedDevices] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [pageInput, setPageInput] = useState("");
    const [reachableCount, setReachableCount] = useState(0);
    const [unreachableCount, setUnreachableCount] = useState(0);
    
    const dispatch = useDispatch();

    const { interfaceData, portChannelData } = useSelector((state) => ({
        interfaceData: state.Interface_reducer.interfaceData?.interfaceList,
        portChannelData: state.Interface_reducer.interfaceData?.portChannelDTOList,
    }), shallowEqual);

    const fetchDevices = async (page = 1, deviceSearchId = null) => {
        try {
            const requestBody = {
                pageNo: page,
                pageSize: 10,
                sortBy: "deviceId",
                sortOrder: "ASC",
                deviceId: deviceSearchId,
            };

            const response = await axios.post(
                `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/list`,
                requestBody
            );

            const devices = response?.deviceListResponseDTO || [];
            setDeviceList(devices);
            setTotalPages(Math.ceil(response?.totalSize / 10));
            setReachableCount(response?.reachableCount || 0);
            setUnreachableCount(response?.unreachableCount || 0);
        } catch (error) {
            console.error("Error fetching device data:", error);
        }
    };

    useEffect(() => {
        fetchDevices(currentPage);
    }, [currentPage]);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
            fetchDevices(newPage);
        }
    };

    const handlePageInputChange = (e) => {
        setPageInput(e.target.value);
    };

    const handlePageInputSubmit = (e) => {
        e.preventDefault();
        const newPage = parseInt(pageInput);
        if (!isNaN(newPage) && newPage >= 1 && newPage <= totalPages) {
            handlePageChange(newPage);
        }
        setPageInput("");
    };

    const nodeLabels = useMemo(() => {
        const labels = [];
        if (!Array.isArray(allNodes)) {
            return labels;
        }
        const stack = [...allNodes];
        while (stack.length) {
            const current = stack.pop();
            if (current && typeof current === 'object') {
                if (current.label) {
                    labels.push(current.label);
                }
                Object.values(current).forEach(value => {
                    if (typeof value === 'object') {
                        stack.push(value);
                    }
                });
            }
        }
        return labels;
    }, [allNodes]);

    const onDragStart = useCallback((event, iface) => {
        const interfaceData = JSON.stringify(iface);
        event.dataTransfer.setData('application/reactflow', interfaceData);
        event.dataTransfer.effectAllowed = 'move';
    }, []);

    useEffect(() => {
        deviceList.forEach(device => {
            if (expandedDevices[device.deviceId]) {
                dispatch(getInterfaceData(device.deviceId));
            }
        });
    }, [expandedDevices, deviceList, dispatch]);

    const handleSearch = useCallback((event) => {
        setSearchTerm(event.target.value);
    }, []);

    const handleDeviceSearch = useCallback((event) => {
        setDeviceSearchTerm(event.target.value);
    }, []);

    const handleDeviceSearchSubmit = useCallback((event) => {
        event.preventDefault();
        fetchDevices(1, deviceSearchTerm);
    }, [deviceSearchTerm]);

    const toggleDeviceExpansion = useCallback((deviceId) => {
        setExpandedDevices(prevState => ({
            ...prevState,
            [deviceId]: !prevState[deviceId]
        }));
    }, []);

    const handleDeviceSelect = useCallback((deviceId) => {
        setSelectedDevice(deviceId);
        setDeviceId(deviceId);
    }, [setSelectedDevice, setDeviceId]);

    const filteredInterfaces = useMemo(() => {
        const licensedInterfaces = interfaceData?.filter(iface => iface.isLicensed) || [];
        const unlicensedInterfaces = interfaceData?.filter(iface => !iface.isLicensed) || [];
        const portChannels = portChannelData || [];
        let interfaces = [...licensedInterfaces, ...portChannels, ...unlicensedInterfaces].filter(iface =>
            iface?.name?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (removeInterfaceDuplicates) {
            interfaces = interfaces.filter(iface => !nodeLabels.includes(iface.name));
        }
        return interfaces;
    }, [interfaceData, portChannelData, removeInterfaceDuplicates, nodeLabels, searchTerm]);

    const renderInterface = useCallback((iface) => {
        const { name, isLicensed } = iface;
        const isSmallScreen = window.innerWidth < 768;
        const displayName = isSmallScreen
            ? name.toLowerCase().includes('ethernet')
                ? `eth${name.match(/\d+/)}`
                : name.toLowerCase().includes('portchannel')
                    ? `port${name.match(/\d+/)}`
                    : name
            : name;
        const className = name.toLowerCase().startsWith('port')
            ? "bg-white"
            : isLicensed
                ? "bg-white"
                : "bg-light";
        const draggable = name.toLowerCase().startsWith('port') || isLicensed;
        const cursorStyle = draggable ? 'move' : 'not-allowed';
        return (
            <div
                key={name}
                className={`${className} border p-1 px-2 rounded mb-1`}
                draggable={draggable}
                onDragStart={draggable ? (event) => onDragStart(event, { name }) : undefined}
                style={{ cursor: cursorStyle, marginLeft: '20px' }}
            >
                <span>{displayName}</span>
            </div>
        );
    }, [onDragStart]);

    return useMemo(() => (
        <Card>
            <CardBody className='p-1 '>
                <div className="vstack gap-1" style={{ height: '100vh' }}>
                    <div>
                        <div
                            draggable
                            style={{ cursor: 'move' }}
                            onDragStart={(event) => onDragStart(event, { name: "newFilter" })}
                            className="bg-white border text-center p-1 rounded border filtermapbtn"
                        >
                            <span className="text-center">Filter</span>
                            <Blue className="filterconnector" />
                        </div>
                    </div>
                    <div>
                        <i className="searchiconinterface"></i>
                        {!selectedDevice ? (
                            <form onSubmit={handleDeviceSearchSubmit} className="d-flex">
                                <Input
                                    className=" searchinterfaceinput"
                                    type="text"
                                    placeholder="devices..."
                                    value={deviceSearchTerm}
                                    onChange={handleDeviceSearch}
                                />
                                <Button size="sm" type="submit" className="ml-1"><i className="ri-search-line"></i></Button>
                            </form>
                        ) : (
                            <Input
                                className=" searchinterfaceinput"
                                type="text"
                                placeholder="interfaces..."
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                        )}
                    </div>
                        <div style={{height:'70vh'}}>
                            {deviceList.map(device => (
                                <div key={device.id}>
                                    <FormGroup check>
                                        <Label check style={{ cursor: 'pointer', marginBottom: '5px', fontWeight: selectedDevice === device.deviceId ? 'bold' : 'normal' }}>
                                            <ReactstrapInput
                                                type="checkbox"
                                                checked={selectedDevice === device.deviceId}
                                                onChange={() => handleDeviceSelect(device.deviceId)}
                                            />
                                            {selectedDevice === device.deviceId ? (
                                                <span onClick={() => toggleDeviceExpansion(device.deviceId)}>
                                                    {expandedDevices[device.deviceId] ? '▼' : '▶'} {device.deviceId}
                                                </span>
                                            ) : (
                                                device.deviceId
                                            )}
                                        </Label>
                                    </FormGroup>
                                    {expandedDevices[device.deviceId] && selectedDevice === device.deviceId && (
                                       
                                            <div className=" card border">
                                                 <SimpleBar style={{ height: '50vh' }}>
                                                {filteredInterfaces.map(renderInterface)}
                                                </SimpleBar>
                                            </div>
                                      
                                    )}
                                </div>
                            ))}
                        </div>
                    
                    
                        <div className="vstack">
                            <span >Page {currentPage} of {totalPages}</span>
                            <div className="gap-1">
                                <Button size="sm" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>Prev</Button>
                                <Button size="sm" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>Next</Button>
                            </div>
                            <form onSubmit={handlePageInputSubmit} className="d-flex">
                                <Input
                                    type="number"
                                    value={pageInput}
                                    onChange={handlePageInputChange}
                                    placeholder=""
                                    style={{ width: '40px' }}
                                    min="1"
                                    max={totalPages}
                                />
                                <Button size="sm" type="submit" className="ml-1">Go</Button>
                            </form>
                        </div>
                    
                </div>
            </CardBody>
        </Card>
    ), [filteredInterfaces, renderInterface, searchTerm, deviceSearchTerm, onDragStart, handleSearch, handleDeviceSearch, handleDeviceSearchSubmit, deviceList, expandedDevices, toggleDeviceExpansion, selectedDevice, handleDeviceSelect, currentPage, totalPages, pageInput]);
});

export default InterfaceList;