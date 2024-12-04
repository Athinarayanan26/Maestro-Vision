import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import SimpleBar from "simplebar-react";
import axios from "axios";
import { getInterfaceData } from "../../../../../store/Interfaces/action";
import { getActionData, getIngressConfigData , getAclConfigData} from "../../../../../store/AdvancedPacketBroker/action";
import { useAdvancedPacketBroker } from "../../../PacketBrokerNewDesign/PacketBrokerThreePane/Context/Context";
import { Input, Card, CardBody, Label,  Button, Spinner } from "reactstrap";
import { DOMAIN, PROTOCOL, PORT_8081 } from "../../../../../helpers/url_helper";
import { ReactComponent as Por } from '../../../../../assets/images/packetbroker/por.svg';
import { Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";
import { GoDotFill } from "react-icons/go";
import classnames from 'classnames';
import "react-toastify/dist/ReactToastify.css";
const InterfaceList = React.memo(function InterfaceList() {
    const { EditMap, setEditMap, selectedDevice, setSelectedDevice, setDeviceId, allNodes, removeInterfaceDuplicates, setSelectedDeviceOSVersion, selectedDeviceOSVersion } = useAdvancedPacketBroker();
    const [searchTerm, setSearchTerm] = useState("");
    const [deviceSearchTerm, setDeviceSearchTerm] = useState("");
    const [deviceList, setDeviceList] = useState([]);
    const [expandedDevices, setExpandedDevices] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [pageInput, setPageInput] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    const dispatch = useDispatch();


    // Find interface status
    const InterfaceStatus = (ethernet) => {
        const ethernetcheck = interfaceData?.find(iface => iface.name === ethernet);
        if (ethernetcheck) {
            return ethernetcheck.operationStatus;
        }

    }
    const [activeTab, setActiveTab] = useState('1');

    const toggle = (tab) => {
        if (activeTab !== tab) setActiveTab(tab);
    };

    const handleClick = (event, tabId) => {
        event.preventDefault(); // Prevent the default click behavior
        toggle(tabId); // Custom toggle function
    };

    const { interfaceData, portChannelData, InterfaceDataLoading } = useSelector((state) => ({
        interfaceData: state.Interface_reducer.interfaceData?.interfaceList,
        portChannelData: state.Interface_reducer.interfaceData?.portChannelDTOList,
        InterfaceDataLoading: state.Interface_reducer.InterfaceDataLoading,
    }), shallowEqual);
    const {  pro_getinterfacephyLoading, pro_getactiondata, pro_getingressgroupdata } = useSelector((state) => ({
        pro_getinterfacephyLoading: state.AdvancedPP_reducer.pro_getinterfacephyLoading,
        pro_getinterfacephy123: state.AdvancedPP_reducer.pro_getinterfacephy,
        pro_actionLoading: state?.AdvancedPP_reducer?.pro_actionLoading,
        pro_getactiondata: state?.AdvancedPP_reducer?.pro_getactiondata,
        pro_getinterfacestat: state?.AdvancedPP_reducer?.pro_getinterfacestat,
        pro_getingressgroupdata: state?.AdvancedPP_reducer?.pro_getingressgroupdata
    }));

    useEffect(() => {
        dispatch(getIngressConfigData("10.200.10.11"))
    }, [dispatch])

    const pro_getinterfacephy = pro_getingressgroupdata !== undefined ? pro_getingressgroupdata['ingressId'] : []

    const actionLists = []
    if (pro_getactiondata !== undefined && pro_getactiondata['Id'] !== undefined && !Array.isArray(pro_getactiondata)) {
        Object.keys(pro_getactiondata['Id']).map((idKey) => {
            actionLists.push(idKey)
        })
    }



    const fetchDevices = async (page = 1, deviceSearchId = "") => {
        setIsLoading(true);
        try {
            const requestBody = {
                pageNo: page,
                pageSize: 10,
                sortBy: "deviceId",
                sortOrder: "ASC",
                deviceId: deviceSearchId || null,
            };

            const response = await axios.post(
                `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/all/list`,
                requestBody
            );

            const devices = [...(response?.deviceListResponseDTO || []), ...(response?.deviceResponseDTO || [])];
            setDeviceList(devices);
            setTotalPages(Math.ceil(response?.totalSize / 10));
        } catch (error) {
            console.error("Error fetching device data:", error);
        } finally {
            setIsLoading(false);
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

    // Event on device select from leftside pannel
    const handleDefaultDeviceSelect = useCallback((deviceId, osVersion) => {
        //console.log(deviceId)
        setSelectedDevice(deviceId);
        setDeviceId(deviceId);
        setSelectedDeviceOSVersion(osVersion);
       

        if (deviceId) {
            if (osVersion === 'OCTEONTX') {
                dispatch(getIngressConfigData(deviceId));
                dispatch(getActionData({ "deviceId": deviceId }));
                dispatch(getAclConfigData({deviceId:deviceId}));
            } else {
                dispatch(getInterfaceData(deviceId));
            }
        }
    }, [dispatch, setSelectedDevice, setDeviceId, setSelectedDeviceOSVersion]);

    if (selectedDevice == null) {
        const firstDevice = deviceList.length != 0 ? deviceList[0] : [];
        //console.log(firstDevice.deviceId, firstDevice.osVersion)
        handleDefaultDeviceSelect(firstDevice.deviceId, firstDevice.osVersion)
        setEditMap(null);
    }


    const handleDeviceSelect = useCallback((deviceId, osVersion) => {
        //console.log(deviceId)
        setSelectedDevice(deviceId);
        setDeviceId(deviceId);
        setSelectedDeviceOSVersion(osVersion);

        if (deviceId) {
            if (osVersion === 'OCTEONTX') {
                dispatch(getIngressConfigData(deviceId));
            } else {
                dispatch(getInterfaceData(deviceId));
            }
        }
        // if(EditMap == null){
        //     if(mapList.length > 0) {            
        //         mapList.forEach((map, index) => {                
        //             if (index === 0) {
        //                 setEditMap(map);
        //             }
        //           });
        //     }
        // }

    }, [dispatch, EditMap, setEditMap, setSelectedDevice, setDeviceId, setSelectedDeviceOSVersion]);

    
    //console.log(pro_getinterfacephy)
    const filteredInterfaces = useMemo(() => {
        if (selectedDevice && deviceList.find(device => device.deviceId === selectedDevice)?.osVersion === 'OCTEONTX') {
            return Object.keys(pro_getinterfacephy || {})
                .filter(name => name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map(name => ({ name }));
        }

        const licensedInterfaces = interfaceData?.filter(iface => iface.isLicensed) || [];
        const unlicensedInterfaces = interfaceData?.filter(iface => !iface.isLicensed) || [];
        const portChannels = portChannelData || [];
        let interfaces = [...licensedInterfaces, ...portChannels].filter(iface =>   // , ...unlicensedInterfaces
            iface?.name?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (removeInterfaceDuplicates) {
            interfaces = interfaces.filter(iface => !nodeLabels.includes(iface.name));
        }
        return interfaces;
    }, [interfaceData, portChannelData, removeInterfaceDuplicates, nodeLabels, searchTerm, selectedDevice, deviceList, pro_getinterfacephy]);


    const filteredActionList = () => {
        actionLists.forEach(item => {

            const draggable = true
            const cursorStyle = draggable ? 'move' : 'not-allowed';
            return (
                <div
                    key={item}
                    draggable={draggable}
                    onDragStart={(event) => onDragStart(event, { item })}
                    style={{ cursor: cursorStyle, width: 'auto' }}
                >
                    <div className="row">
                        <div className="col d-flex p-2 ml-1">
                            <Por />&nbsp;&nbsp;<span className="text-center pl-1" htmlFor="text" style={{ textDecoration: 'underline ' }} >{item} </span>
                        </div>
                    </div>
                </div>
            );
        })

    }

    const renderInterface = useCallback((iface) => {
        const { name, isLicensed } = iface;
        const displayName = name;
        const className = name.toLowerCase().startsWith('port')
            ? "bg-white"
            : isLicensed
                ? "bg-white"
                : "bg-light";
        const draggable = name.toLowerCase().startsWith('port') || isLicensed || selectedDeviceOSVersion === 'OCTEONTX';
        const cursorStyle = draggable ? 'move' : 'not-allowed';
        return (
            <div
                key={name}
                className={className}
                draggable={draggable}
                onDragStart={draggable ? (event) => onDragStart(event, { name }) : undefined}
                style={{ cursor: cursorStyle, width: 'auto' }}
            >
                <div className="row">
                    <div className="col d-flex p-2 ml-1">
                        <Por />&nbsp;&nbsp;<span className="text-center pl-1" htmlFor="text" style={{ textDecoration: 'underline ' }} >{displayName} {InterfaceStatus(displayName) === "up" ? <GoDotFill style={{ color: 'green' }} /> : <GoDotFill style={{ color: 'orange' }} />}</span>
                    </div>
                </div>
            </div>
        );
    }, [onDragStart, selectedDeviceOSVersion]);

    const renderActions = useCallback((actionid) => {

        const name = "Action " + actionid;
        const className = "actionidbg-light";
        const draggable = true;
        const cursorStyle = draggable ? 'move' : 'not-allowed';
        return (
            <div
                key={actionid}
                className={className}
                draggable={draggable}
                onDragStart={draggable ? (event) => onDragStart(event, { name }) : undefined}
                style={{ cursor: cursorStyle, width: 'auto' }}
            >
                <div className="row">
                    <div className="col d-flex p-2 ml-1">
                        <Por />&nbsp;&nbsp;<span className="text-center pl-1" htmlFor="text" style={{ textDecoration: 'underline ' }} > {"Action " + actionid} </span>
                    </div>
                </div>
            </div>
        );
    }, [onDragStart, selectedDeviceOSVersion]);

    return useMemo(() => (
        <Card>
            <CardBody className='p-1 '>
                <div className="vstack gap-1" style={{ height: '100vh' }}>
                    <div>
                        <i className="searchiconinterface"></i>
                        {!selectedDevice || !expandedDevices[selectedDevice] ? (
                            <form onSubmit={handleDeviceSearchSubmit} className="d-flex">
                                <Input
                                    className=" searchdeviceinput"
                                    type="text"
                                    placeholder="devices..."
                                    value={deviceSearchTerm}
                                    onChange={handleDeviceSearch}
                                    style={{
                                        borderRadius: '25px',
                                        height: '32px',
                                    }}
                                />
                                <button
                                    size="sm"
                                    type="submit"
                                    style={{
                                        borderRadius: '50%',
                                        width: '40px',
                                        border: 'none',
                                        height: '32px',
                                    }}
                                >
                                    <i className="ri-search-line"></i>
                                </button>
                            </form>
                        ) : (

                            <Input
                                className=" searchinterfaceinput"
                                type="text"
                                placeholder="interfaces..."
                                style={{
                                    borderRadius: '25px',
                                    height: '32px',
                                }}
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                        )}
                    </div>

                    <div style={{ height: '90vh' }}>
                        <SimpleBar className="p-1" style={{ height: '88vh' }}>
                            {isLoading ? (
                                <div className="text-center">
                                    <Spinner color="primary" />
                                </div>
                            ) : (
                                deviceList.map(device => (
                                    <div key={device.id}>
                                        <Label check style={{ cursor: 'pointer', marginBottom: '5px', fontWeight: selectedDevice === device.deviceId ? 'bold' : 'normal', display: 'flex', alignItems: 'center' }}>
                                            {selectedDevice === device.deviceId ? (
                                                <span onClick={() => toggleDeviceExpansion(device.deviceId)} style={{ display: 'flex', alignItems: 'center' }}>
                                                    {expandedDevices[device.deviceId] ? '▼' : '▶'}&nbsp;{device.deviceId}
                                                </span>
                                            ) : (
                                                <span onClick={() => handleDeviceSelect(device.deviceId, device.osVersion)} style={{ display: 'flex', alignItems: 'center' }}>
                                                    {device.deviceId}
                                                </span>
                                            )}
                                            &nbsp;
                                            <span className={device?.status === 'Reachable' ? 'badge rounded-pill badge-soft-success' : 'badge rounded-pill badge-soft-danger'} style={{ fontSize: '0.6em', display: 'flex', alignItems: 'center' }}>
                                                {device?.status === 'Reachable' ? <i className="ri-arrow-up-line me-1" style={{ color: 'green' }}></i> : <i className="ri-arrow-down-line me-1" style={{ color: 'red' }}></i>}
                                                {device.osVersion}
                                            </span>
                                        </Label>

                                        {expandedDevices[device.deviceId] && selectedDevice === device.deviceId && (
                                            <div className="border">
                                                <SimpleBar style={{ height: '80vh' }}>
                                                    {device.osVersion === 'OCTEONTX' ? (
                                                        <>
                                                            <>

                                                                <div style={{ padding: '10px' }}>
                                                                    <Nav tabs>
                                                                        <NavItem>
                                                                            <NavLink
                                                                                className={classnames({ active: activeTab === '1' })}
                                                                                onClick={(e) => handleClick(e, '1')} // Handle the click event
                                                                                style={{ padding: '5px', fontSize: 'smaller' }}
                                                                            >
                                                                                Ingress
                                                                            </NavLink>
                                                                        </NavItem>
                                                                        <NavItem>
                                                                            <NavLink
                                                                                className={classnames({ active: activeTab === '2' })}
                                                                                onClick={(e) => handleClick(e, '2')} // Handle the click event
                                                                                style={{ padding: '5px', fontSize: 'smaller' }}
                                                                            >
                                                                                Egress
                                                                            </NavLink>
                                                                        </NavItem>
                                                                    </Nav>

                                                                    <TabContent activeTab={activeTab}>
                                                                        <TabPane tabId="1">
                                                                            {pro_getinterfacephyLoading ? (
                                                                                <div className="text-center">
                                                                                    <Spinner color="primary" />
                                                                                </div>
                                                                            ) : (
                                                                                filteredInterfaces.map(renderInterface)
                                                                            )}
                                                                        </TabPane>
                                                                        <TabPane tabId="2">
                                                                            <div>
                                                                                <div>
                                                                                    {actionLists && actionLists.length > 0 ? (
                                                                                        actionLists.map(action => (
                                                                                            renderActions(action)
                                                                                        ))
                                                                                    ) : (
                                                                                        <p>No actions found</p>
                                                                                    )}
                                                                                </div>
                                                                                {/* <div>
                                                                                    {actionLists && actionLists.length > 0 ? (
                                                                                        actionLists.map(action => (
                                                                                            <div key={action}>
                                                                                                <div
                                                                                                    key={action}
                                                                                                    draggable={true}
                                                                                                    style={{ cursor: 'move', width: 'auto' }}
                                                                                                >
                                                                                                    <div className="row">
                                                                                                        <div className="col d-flex p-2 ml-1">
                                                                                                            <Por />&nbsp;&nbsp;<span className="text-center pl-1" htmlFor="text" style={{ textDecoration: 'underline ' }} >Action {action}</span>
                                                                                                        </div>
                                                                                                    </div>
                                                                                                </div>
                                                                                            </div>
                                                                                        ))
                                                                                    ) : (
                                                                                        <p>No actions found</p>
                                                                                    )}
                                                                                </div> */}
                                                                            </div>
                                                                        </TabPane>
                                                                    </TabContent>
                                                                </div>

                                                            </>
                                                        </>
                                                    ) : (
                                                        InterfaceDataLoading ? (
                                                            <div className="text-center">
                                                                <Spinner color="primary" />
                                                            </div>
                                                        ) : (
                                                            filteredInterfaces.map(renderInterface)
                                                        )
                                                    )}
                                                </SimpleBar>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </SimpleBar>
                    </div>
                    <div className="hstack d-flex pe-1 ps-1">
                        <span >{currentPage}/{totalPages}</span>&nbsp;
                        <Button className="me-1 " size="sm" style={{ width: '12px', height: '16px', padding: '0px' }} onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>◀</Button>
                        <Button size="sm" style={{ width: '12px', height: '16px', padding: '0px' }} onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>▶</Button> &nbsp;&nbsp;
                        <form onSubmit={handlePageInputSubmit} className="d-flex">
                            <Input
                                type="number"
                                value={pageInput}
                                onChange={handlePageInputChange}
                                placeholder=""
                                style={{ width: '20px', height: '16px', padding: '0px' }}
                                min="1"
                                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                disabled={totalPages === 1}
                                max={totalPages}
                            />
                            <Button size="sm" style={{ width: '20px', height: '18px', padding: '0px' }} disabled={totalPages === 1} type="submit" className="ml-1">Go</Button>
                        </form>
                    </div>
                </div>
            </CardBody>
        </Card>
    ), [filteredInterfaces, renderInterface, searchTerm, deviceSearchTerm, onDragStart, handleSearch, handleDeviceSearch, handleDeviceSearchSubmit, deviceList, expandedDevices, toggleDeviceExpansion, selectedDevice, handleDeviceSelect, currentPage, totalPages, pageInput, InterfaceDataLoading, pro_getinterfacephyLoading, isLoading]);
});

export default InterfaceList;