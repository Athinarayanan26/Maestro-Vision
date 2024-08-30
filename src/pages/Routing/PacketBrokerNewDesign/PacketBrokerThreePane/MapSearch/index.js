import React, { useState, useRef, useCallback, useMemo, useEffect } from "react";
import { Input, Button, Modal, ModalHeader, ModalBody } from "reactstrap";
import { useAdvancedPacketBroker } from "../Context/Context";
import { useSelector, useDispatch } from "react-redux";
import "../styles/MapSearch.css";
import { getInterfaceData } from "../../../../../store/Interfaces/action";
import { getMapByDeviceIDData } from "../../../../../store/actions";
import { GET_RULE_DATA_BY_ID } from "../../../../../helpers/url_helper";
import { FaPencilAlt } from "react-icons/fa";
import axios from "axios";

const MapSearch = () => {
    const dispatch = useDispatch();
    const [search, setSearch] = useState("");
    const [modalSearch, setModalSearch] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [openItems, setOpenItems] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const itemsPerPage = 20;
    const { setEditMap, setConfTab, setConfigModal, setEditRuleData, setDeviceId, setglobalSearchModal, globalSearchModal, isAdmin } = useAdvancedPacketBroker();
    const [selectedFilters, setSelectedFilters] = useState({ device: false, map: false, rule: false, all: true });
    const [activeSearchKey, setActiveSearchKey] = useState(null);
    const mapList = useSelector(state => state.PacketProker_reducer?.mapList);
    const interfaceDataSelector = useMemo(() => {
        return state => state.Interface_reducer.interfaceData?.interfaceList;
    }, []);

    const interfaceData = useSelector(interfaceDataSelector);

    const fetchData = useCallback(async (page) => {
        try {
            const response = await axios.post('http://localhost:8081/device/maprulepage', {
                pageNo: page,
                pageSize: itemsPerPage,
                deviceId: selectedFilters.device ? search : null,
                mapId: selectedFilters.map ? search : null,
            });
            setSearchResults(response.devices || []);
            setTotalPages(Math.ceil(response.totalItems / itemsPerPage));
            setCurrentPage(page);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }, [itemsPerPage, search, selectedFilters]);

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
        setConfTab('1');
        setConfigModal(true);
    }, [dispatch, setEditMap, setDeviceId, setConfTab, setConfigModal]);

    const highlightText = useCallback((text, highlight) => {
        if (!text || !highlight || !highlight.trim()) {
            return <span>{text}</span>;
        }
        const regex = new RegExp(`(${highlight})`, 'gi');
        const parts = text.split(regex);
        return (
            <span>
                {parts.filter(String).map((part, i) => {
                    return regex.test(part) ? (
                        <span key={i} style={{ backgroundColor: 'yellow', color: 'black' }}>{part}</span>
                    ) : (
                        <span key={i}>{part}</span>
                    );
                })}
            </span>
        );
    }, []);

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
        setConfTab("2");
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

    const toggleFilter = useCallback((filter) => {
        setSelectedFilters(prev => {
            const newFilters = { device: false, map: false, rule: false, all: false };
            newFilters[filter] = true;
            return newFilters;
        });
        setActiveSearchKey(filter);
    }, []);

    const handleSearch = useCallback(() => {
        fetchData(1);
        setglobalSearchModal(true);
        setModalSearch(search);
        setActiveSearchKey(null);
    }, [fetchData, setglobalSearchModal, search]);

    const renderSearchResults = useMemo(() => {
        const filteredResults = searchResults.filter(device => {
            const searchLower = modalSearch.toLowerCase();
            if (selectedFilters.all) {
                return Object.entries(device).some(([key, value]) =>
                    value && value.toString().toLowerCase().includes(searchLower)
                ) || device.ruleList?.some(rule =>
                    Object.values(rule).some(value =>
                        value && value.toString().toLowerCase().includes(searchLower)
                    )
                );
            } else if (selectedFilters.device) {
                return device.deviceId && device.deviceId.toLowerCase().includes(searchLower);
            } else if (selectedFilters.map) {
                return device.mapId && device.mapId.toLowerCase().includes(searchLower);
            } else if (selectedFilters.rule) {
                return device.ruleList?.some(rule => rule.ruleId && rule.ruleId.toLowerCase().includes(searchLower));
            }
            return false;
        });

        return (
            <div className="hstack gap-2 " style={{ minHeight: '100%' }}>
                <div style={{ overflowY: 'auto', paddingRight: '10px', minWidth: '80%', minHeight: '320px', maxHeight: '320px' }} className="border">
                    {filteredResults.length === 0 ? (
                        <div className="text-center mt-5">
                            <i className="ri-information-2-line" style={{ fontSize: '48px', color: '#ccc' }}></i>
                            <p className="mt-2">No data found</p>
                        </div>
                    ) : (
                        <>
                            {currentPage > 1 && (
                                <div className="text-center mb-2">
                                    <Button color="primary" onClick={handlePreviousPage}>
                                        <i className="ri-arrow-up-s-line"></i> Previous Page
                                    </Button>
                                </div>
                            )}
                            {filteredResults.map((device, deviceIndex) => (
                                <div key={`device-${device.deviceId}-${deviceIndex}`} className="ms-2">
                                    <div onClick={() => toggleItem(deviceIndex)} style={{ cursor: 'pointer' }}>
                                        <div className="d-flex justify-content-between align-items-center"></div>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <h6>Map ID: {highlightText(device.mapId, modalSearch)}</h6>
                                            <button className="btn btn-sm btn-outline-secondary" onClick={() => handleMapSelect(device)}><i className="ri-pencil-line"></i></button>
                                        </div>
                                        <p>Device ID: {highlightText(device.deviceId, modalSearch)}</p>
                                    </div>
                                    <div className="d-flex flex-wrap">
                                        {Object.entries(device).map(([key, value]) => {
                                            if (key !== 'deviceId' && key !== 'mapId' && key !== 'ruleList' && value && value.toString().toLowerCase().includes(modalSearch.toLowerCase())) {
                                                return (
                                                    <div key={key} className="me-3 mb-2">
                                                        <span className="fw-bold">{key}:</span>{' '}
                                                        <span>{highlightText(value.toString(), modalSearch)}</span>
                                                    </div>
                                                );
                                            }
                                            return null;
                                        })}
                                    </div>



                                    {device.ruleList && device.ruleList.map((rule, ruleIndex) => (
                                        <div key={`rule-${rule.ruleId}-${ruleIndex}`} className="mb-2 border" >
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span>Rule ID: {highlightText(rule.ruleId, modalSearch)}</span>
                                                <button
                                                    className="btn btn-sm btn-outline-secondary"
                                                    onClick={() => handleRuleEdit({ ruleId: rule?.ruleId, mapId: device?.mapId, deviceId: device?.deviceId, mapData: device })}
                                                >
                                                    <i className="ri-pencil-line"></i>
                                                </button>
                                            </div>
                                            <div style={{ whiteSpace: 'normal', overflow: 'hidden', textOverflow: 'ellipsis' }} >
                                                {Object.entries(rule).map(([key, value]) => (
                                                    <span key={key}>
                                                        {key}: {highlightText(value, modalSearch)}{' '}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                    <hr />

                                </div>

                            ))}
                            {currentPage < totalPages && (
                                <div className="text-center mt-2">
                                    <Button color="primary" onClick={handleNextPage}>
                                        <i className="ri-arrow-down-s-line"></i> Next Page
                                    </Button>
                                </div>
                            )}
                        </>
                    )}
                </div>
                <div className="border" style={{ flex: 1, minHeight: '320px' }} >
                    <div className="d-flex flex-column p-1">
                        <div>
                            <Button color={selectedFilters.device ? "primary" : "light"} className="btn-label rounded-pill bg-gradient btn-border" style={{ cursor: 'pointer' }} onClick={() => toggleFilter('device')}> <i className="ri-device-line label-icon align-middle fs-16 me-2"></i> Device </Button>&nbsp;&nbsp;
                            <Button color={selectedFilters.map ? "primary" : "light"} className="btn-label rounded-pill bg-gradient btn-border" style={{ cursor: 'pointer' }} onClick={() => toggleFilter('map')}> <i className="ri-filter-line label-icon align-middle fs-16 me-2"></i> Map </Button>&nbsp;&nbsp;
                            <Button color={selectedFilters.rule ? "primary" : "light"} className="btn-label rounded-pill bg-gradient btn-border" style={{ cursor: 'pointer' }} onClick={() => toggleFilter('rule')}> <i className="ri-filter-line label-icon align-middle fs-16 me-2"></i> Rule </Button>&nbsp;&nbsp;
                            <Button color={selectedFilters.all ? "primary" : "light"} className="btn-label rounded-pill bg-gradient btn-border" style={{ cursor: 'pointer' }} onClick={() => toggleFilter('all')}> <i className="ri-error-warning-line label-icon align-middle fs-16 me-2"></i> All </Button>&nbsp;&nbsp;
                        </div>
                    </div>
                </div>
            </div>
        );
    }, [searchResults, openItems, highlightText, toggleItem, modalSearch, currentPage, totalPages, handlePreviousPage, handleNextPage, selectedFilters, handleMapSelect, handleRuleEdit]);

    return (
        <React.Fragment>
            <div className="hstack gap-1">
                <Input
                    className="form-control me-auto d-flex"
                    type="text"
                    placeholder="Search Device ID, Map ID, or Rule ID..."
                    id="search-allDevice__maps"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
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
                <ModalHeader toggle={toggleGlobalSearchModal} style={{ paddingTop: '2px', paddingBottom: '2px', paddingLeft: '5px' }} >
                    <div className="d-flex w-100">
                        <Input
                            className="form-control w-100"
                            type="text"
                            placeholder="Search within results..."
                            value={modalSearch}
                            onChange={(e) => setModalSearch(e.target.value)}
                        />
                        <div className="ms-3">

                        </div>
                    </div>
                </ModalHeader>
                <ModalBody style={{ paddingTop: '5px', paddingBottom: '5px', paddingLeft: '5px' }}>

                    {renderSearchResults}

                </ModalBody>
            </Modal>
        </React.Fragment>
    );
};

export default React.memo(MapSearch);