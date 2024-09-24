import React, { useState, useRef, useCallback, useMemo, useEffect } from "react";
import { Input, Button, Modal, ModalHeader, ModalBody, ListGroup, ListGroupItem, Badge } from "reactstrap";
import { useAdvancedPacketBroker } from "../Context/Context";
import { useSelector, useDispatch } from "react-redux";
import "../styles/MapSearch.css";
import { getInterfaceData } from "../../../../../store/Interfaces/action";
import { getMapByDeviceIDData } from "../../../../../store/actions";
import axios from "axios";
import SimpleBar from "simplebar-react";
import { GET_MAP_RULE_PAGE , GET_RULE_DATA_BY_ID} from "../../../../../helpers/url_helper";
const MapSearch = () => {
    const dispatch = useDispatch();
    const [search, setSearch] = useState("");
    const [modalSearch, setModalSearch] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [openItems, setOpenItems] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const itemsPerPage = 20;
    const [highlightColor, setHighlightColor] = useState("#FFFF00");
    const [counts, setCounts] = useState({ maps: 0, rules: 0, devices: 0 });

    const { setEditMap, setConfTab, setConfigModal, setEditRuleData, setDeviceId, setglobalSearchModal, globalSearchModal, isAdmin } = useAdvancedPacketBroker();
    const mapList = useSelector(state => state.PacketProker_reducer?.mapList);
    const interfaceDataSelector = useMemo(() => {
        return state => state.Interface_reducer.interfaceData?.interfaceList;
    }, []);

    const interfaceData = useSelector(interfaceDataSelector);

    const fetchData = useCallback(async (page) => {
        try {
            const response = await axios.post(GET_MAP_RULE_PAGE, {
                pageNo: page,
                pageSize: itemsPerPage,
                deviceId: modalSearch.split(':')[0].toLowerCase() === 'device' ? modalSearch.split(':')[1] : null,
                mapId: modalSearch.split(':')[0].toLowerCase() === 'map' ? modalSearch.split(':')[1] : null,
            });
            setSearchResults(response.devices || []);
            setTotalPages(Math.ceil(response.totalItems / itemsPerPage));
            setCurrentPage(page);

            // Calculate counts
            let mapCount = 0;
            let ruleCount = 0;
            let deviceCount = new Set();

            response.devices.forEach(device => {
                deviceCount.add(device.deviceId);
                mapCount++;
                ruleCount += device.ruleList?.length || 0;
            });

            setCounts({
                maps: mapCount,
                rules: ruleCount,
                devices: deviceCount.size
            });

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }, [itemsPerPage, modalSearch]);

    useEffect(() => {
        fetchData(1);
    }, []);

    const toggleItem = useCallback((index) => {
        setOpenItems(prevState => ({
            ...prevState,
            [index]: !prevState[index]
        }));
    }, []);

    const handleMapSelect = useCallback((mapData) => {
        dispatch(getInterfaceData(mapData?.deviceId));
        dispatch(getMapByDeviceIDData({ deviceId: mapData?.deviceId }));
        setEditMap(mapData);
        setDeviceId(mapData?.deviceId);
        setConfTab('MapConfig');
        setConfigModal(true);
    }, [dispatch, setEditMap, setDeviceId, setConfTab, setConfigModal]);

    const highlightText = useCallback((text, highlight, isSearchKey = false) => {
        if (!text || !highlight || !highlight.trim()) {
            return <span>{text}</span>;
        }
        const regex = new RegExp(`(${highlight})`, 'gi');
        const parts = text.split(regex);
        return (
            <span>
                {parts.filter(String).map((part, i) => {
                    return regex.test(part) ? (
                        <span key={i} style={{ backgroundColor: highlightColor, color: 'black' }}>{part}</span>
                    ) : (
                        <span key={i}>{part}</span>
                    );
                })}
            </span>
        );
    }, [highlightColor]);

    const handleNextPage = useCallback(() => {
        if (currentPage < totalPages) {
            fetchData(currentPage + 1);
        }
    }, [currentPage, totalPages, fetchData]);

    const handlePreviousPage = useCallback(() => {
        if (currentPage > 1) {
            fetchData(currentPage - 1);
        }
    }, [currentPage, fetchData]);

    const toggleGlobalSearchModal = useCallback(() => {
        setglobalSearchModal(!globalSearchModal);
    }, [globalSearchModal, setglobalSearchModal]);

    const onEditRules = useCallback(async (data) => {
        const apiUrl = GET_RULE_DATA_BY_ID;
        const requestData = {
            mapId: data?.mapId,
            ruleId: data?.ruleId,
            deviceId: data?.deviceId,
        };

        try {
            const response = await axios.post(apiUrl, requestData);
            setEditRuleData(response);
        } catch (error) {
            console.error("API error:", error);
        }
        setConfigModal(true);
        setConfTab("FilterCriteria");
    }, [setEditRuleData, setConfigModal, setConfTab]);

    const handleRuleEdit = useCallback((ruleData) => {
        setEditMap(ruleData?.mapData);
        console.log('ruleData', ruleData);
        setDeviceId(ruleData?.deviceId);
        dispatch(getInterfaceData(ruleData?.deviceId));
        onEditRules({
            ruleId: ruleData?.ruleId,
            deviceId: ruleData?.deviceId,
            mapId: ruleData?.mapId
        });
    }, [dispatch, onEditRules, setEditMap]);

    const handleSearch = useCallback(() => {
        fetchData(1);
        setglobalSearchModal(true);
    }, [fetchData, setglobalSearchModal]);

    const renderSearchResults = useMemo(() => {
        const [searchKey, searchValue] = modalSearch.split(':').map(item => item.trim());
        const searchKeyLower = searchKey?.toLowerCase();
        const searchValueLower = searchValue?.toLowerCase();

        const filteredResults = searchResults.filter(device => {
            if (!searchKeyLower || !searchValueLower) {
                return true;
            }

            if (searchKeyLower === 'all') {
                return Object.entries(device).some(([key, value]) =>
                    value && value.toString().toLowerCase().includes(searchValueLower)
                ) || device.ruleList?.some(rule =>
                    Object.entries(rule).some(([key, value]) =>
                        value && value.toString().toLowerCase().includes(searchValueLower)
                    )
                );
            }

            switch (searchKeyLower) {
                case 'device':
                    return device.deviceId && device.deviceId.toLowerCase().includes(searchValueLower);
                case 'map':
                    return device.mapId && device.mapId.toLowerCase().includes(searchValueLower);
                case 'rule':
                    return device.ruleList?.some(rule => rule.ruleId && rule.ruleId.toLowerCase().includes(searchValueLower));
                default:
                    return Object.entries(device).some(([key, value]) =>
                        key?.toLowerCase()?.includes(searchKeyLower) && value && value?.toString()?.toLowerCase()?.includes(searchValueLower)
                    ) || device.ruleList?.some(rule =>
                        Object.entries(rule).some(([key, value]) =>
                            key?.toLowerCase()?.includes(searchKeyLower) && value && value?.toString()?.toLowerCase()?.includes(searchValueLower)
                        )
                    );
            }
        });

        const shouldHighlight = (key, value) => {
            return (key?.toLowerCase() === searchKeyLower && value?.toString()?.toLowerCase()?.includes(searchValueLower)) ||
                   (searchKey === '' && value?.toString()?.toLowerCase()?.includes(searchValueLower));
        };

        return (
            <div className="d-flex justify-content-between align-items-center">
                <div className="col-12" style={{ minHeight: '100%', maxHeight: '70vh', overflowY: 'auto' }}>
                    <div>
                        <ListGroup >
                            {filteredResults?.length === 0 ? (
                                <ListGroupItem className="text-center align-items-center" style={{ minHeight: '300px', alignContent: 'center' }}>
                                    <i className="ri-information-2-line" style={{ fontSize: '48px', color: '#ccc' }}></i>
                                    <p className="mt-2">No data found</p>
                                </ListGroupItem>
                            ) : (
                                <>
                                    {currentPage > 1 && (
                                        <ListGroupItem className="text-center">
                                            <Button color="primary" onClick={handlePreviousPage}>
                                                <i className="ri-arrow-up-s-line"></i> Previous Page
                                            </Button>
                                        </ListGroupItem>
                                    )}
                                    {filteredResults?.map((device, deviceIndex) => (
                                        <ListGroupItem key={`device-${device.deviceId}-${deviceIndex}`} style={{ padding: '2px' }}>

                                            <div className="col border ">
                                                <div className="d-flex flex-wrap align-items-center bg-light justify-content-between">
                                                    <div className="d-flex flex-wrap align-items-center">
                                                        <span >{highlightText('Map:', searchKey)} <strong>{shouldHighlight('mapId', device.mapId) ? highlightText(device.mapId, searchValue) : device.mapId}</strong></span>&nbsp;&nbsp;
                                                        <span >{highlightText('Device:', searchKey)} <strong>{shouldHighlight('deviceId', device.deviceId) ? highlightText(device.deviceId, searchValue) : device.deviceId}</strong></span>&nbsp;&nbsp;
                                                        {Object?.entries(device)?.map(([key, value]) => {
                                                            if (key !== 'deviceId' && key !== 'mapId' && key !== 'ruleList') {
                                                                return (
                                                                    <span key={key} className="me-2">
                                                                        {highlightText(key === 'isCLI' ? 'Source of Creation' : key, searchKey)}:
                                                                        <strong>
                                                                            {key === 'isCLI'
                                                                                ? (value ? 'others' : 'nms')
                                                                                : (value
                                                                                    ? (shouldHighlight(key, value) ? highlightText(value.toString(), searchValue) : value.toString())
                                                                                    : 'N/A')}
                                                                        </strong>
                                                                    </span>
                                                                );
                                                            }
                                                            return null;
                                                        })}
                                                    </div>
                                                    <button style={{ border: 'none', background: 'light' }} size="sm" > <i className="ri-edit-box-line" onClick={() => handleMapSelect(device)}></i></button>
                                                </div>
                                                <div className="col-12 p-1 " >
                                                    <SimpleBar style={{ maxHeight: '200px', overflowY: 'auto' }} >
                                                        {device?.ruleList && device?.ruleList?.map((rule, ruleIndex) => (
                                                            <div key={`rule-${rule?.ruleId}-${ruleIndex}`} className=" pt-1">
                                                                <div className="row">
                                                                    <div className="col-1">
                                                                        <span className="fs-14">{highlightText('Rule ID:', searchKey)} <strong>{shouldHighlight('ruleId', rule.ruleId) ? highlightText(rule.ruleId, searchValue) : rule.ruleId}</strong></span>
                                                                    </div>
                                                                    <div className="col-10">
                                                                        {searchKey || searchValue ? (
                                                                            Object?.entries(rule)?.map(([key, value]) =>
                                                                                key !== 'ruleId' && (
                                                                                    <span key={key} className="me-2 d-inline-block">
                                                                                        {highlightText(key, searchKey)} : <strong> {shouldHighlight(key, value) ? highlightText(value ? value.toString() : 'N/A', searchValue) : (value ? value.toString() : 'N/A')} </strong>
                                                                                    </span>
                                                                                )
                                                                            )
                                                                        ) : (
                                                                            <>
                                                                                <span className="me-2 d-inline-block">Counters : <strong> {rule.counters || 'N/A'} </strong></span>
                                                                                <span className="me-2 d-inline-block">Match All : <strong> {rule.matchAll || 'N/A'} </strong></span>
                                                                                <span className="me-2 d-inline-block">Stats : <strong> {rule.stats || 'N/A'} </strong></span>
                                                                                <span className="me-2 d-inline-block">Action : <strong> {rule.action || 'N/A'} </strong></span>
                                                                            </>
                                                                        )}
                                                                    </div>
                                                                    <div className="col-1">
                                                                        <button style={{ border: 'none', background: 'none' }} size="sm" onClick={() => handleRuleEdit({ ruleId: rule?.ruleId, mapId: device?.mapId, deviceId: device?.deviceId, mapData: device })}>
                                                                            <i className="ri-edit-2-line"></i>
                                                                        </button>
                                                                    </div>
                                                                </div>

                                                            </div>

                                                        ))}
                                                    </SimpleBar>
                                                </div>
                                            </div>
                                        </ListGroupItem>
                                    ))}
                                    {currentPage < totalPages && (
                                        <ListGroupItem className="text-center">
                                            <Button color="primary" onClick={handleNextPage}>
                                                <i className="ri-arrow-down-s-line"></i> Next Page
                                            </Button>
                                        </ListGroupItem>
                                    )}
                                </>
                            )}
                        </ListGroup>
                    </div>
                </div>

            </div>
        );
    }, [searchResults, openItems, highlightText, toggleItem, modalSearch, currentPage, totalPages, handlePreviousPage, handleNextPage, handleMapSelect, handleRuleEdit]);

    return (
        <React.Fragment>
            <div className="hstack gap-1">
                <Input
                    className="form-control me-auto d-flex"
                    type="text"
                    placeholder="Search Device ID, Map ID, or Rule ID..."
                    id="search-allDevice__maps"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setModalSearch(`all:${e.target.value}`);
                    }}
                />

                <Button color="primary" onClick={handleSearch} id="searchTooltip">
                    <i className="ri-search-line"></i>
                </Button>
            </div>
            <Modal
                isOpen={globalSearchModal}
                toggle={toggleGlobalSearchModal}
                scrollable={true}
                size="xl"
            >
                <ModalHeader toggle={toggleGlobalSearchModal} style={{ paddingBottom: '2px' }} >
                    <div className="d-flex w-100">
                        <div className="hstack gap-1 col-12" style={{ borderRadius: '30px' }}>
                            <div className="position-relative">
                                <Input
                                    style={{ borderRadius: '30px', paddingLeft: '35px' }}
                                    className="form-control w-100"
                                    type="text"
                                    placeholder="filter:value"
                                    value={modalSearch}
                                    onChange={(e) => setModalSearch(e.target.value)}
                                />
                                <i className="ri-search-line search-icon" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}></i>
                            </div>
                        </div>

                        {/* <div style={{ minWidth: '30px' }}>
                            <Input
                                type="color"
                                id="highlightColor"
                                name="highlightColor"
                                className="p-0 m-1"
                                value={highlightColor}
                                onChange={(e) => setHighlightColor(e.target.value)}
                                style={{
                                    width: '30px',
                                    height: '30px',
                                    padding: '0',
                                    border: 'none',
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    cursor: 'pointer'
                                }}
                            />
                            <span></span>
                        </div> */}
                    </div>
                </ModalHeader>
                <ModalBody style={{ paddingTop: '5px', paddingBottom: '20px', paddingLeft: '20px' }}>
                    {renderSearchResults}
                </ModalBody>
            </Modal>
        </React.Fragment>
    );
};

export default React.memo(MapSearch);