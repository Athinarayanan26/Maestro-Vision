import React, { useState, useRef, useCallback, useMemo, useEffect } from "react";
import { Input, Button, Modal, ModalHeader, ModalBody, ListGroup, ListGroupItem } from "reactstrap";
import { useAdvancedPacketBroker } from "../Context/Context";
import { useSelector, useDispatch } from "react-redux";
import "../styles/MapSearch.css";
import { getInterfaceData } from "../../../../../store/Interfaces/action";
import { getMapByDeviceIDData } from "../../../../../store/actions";
import { GET_RULE_DATA_BY_ID } from "../../../../../helpers/url_helper";
import { FaPencilAlt } from "react-icons/fa";
import axios from "axios";
import SimpleBar from "simplebar-react";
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
    const [selectedFilters, setSelectedFilters] = useState({ device: false, map: false, rule: false, all: true, filter: false });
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
            const newFilters = { device: false, map: false, rule: false, all: false, filter: false };
            newFilters[filter] = true;
            return newFilters;
        });
        setActiveSearchKey(filter);
        setModalSearch(search);
    }, [search]);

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
                    (key.toLowerCase().includes(searchLower) || (value && value.toString().toLowerCase().includes(searchLower)))
                ) || device.ruleList?.some(rule =>
                    Object.entries(rule).some(([key, value]) =>
                        (key.toLowerCase().includes(searchLower) || (value && value.toString().toLowerCase().includes(searchLower)))
                    )
                );
            } else if (selectedFilters.device) {
                return device.deviceId && (device.deviceId.toLowerCase().includes(searchLower) || 'deviceid'.includes(searchLower));
            } else if (selectedFilters.map) {
                return device.mapId && (device.mapId.toLowerCase().includes(searchLower) || 'mapid'.includes(searchLower));
            } else if (selectedFilters.rule) {
                return device.ruleList?.some(rule => rule.ruleId && (rule.ruleId.toLowerCase().includes(searchLower) || 'ruleid'.includes(searchLower)));
            } else if (selectedFilters.filter) {
                return device.ruleList?.some(rule =>
                    Object.entries(rule).some(([key, value]) =>
                        (key.toLowerCase().includes(searchLower) || (value && value.toString().toLowerCase().includes(searchLower)))
                    )
                );
            }
            return false;
        });

        const shouldHighlight = (key, value) => {
            if (selectedFilters.all) return true;
            if (selectedFilters.device && (key === 'deviceId' || key.toLowerCase().includes(modalSearch.toLowerCase()))) return true;
            if (selectedFilters.map && (key === 'mapId' || key.toLowerCase().includes(modalSearch.toLowerCase()))) return true;
            if (selectedFilters.rule && (key === 'ruleId' || key.toLowerCase().includes(modalSearch.toLowerCase()))) return true;
            if (selectedFilters.filter) return true;
            return false;
        };

        return (
            <div className="d-flex justify-content-between align-items-center">
                <div className="col-12" style={{ minHeight: '100%', maxHeight: '70vh', overflowY: 'auto' }}>
                    <div>
                        <ListGroup>
                            {filteredResults.length === 0 ? (
                                <ListGroupItem className="text-center" >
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
                                    {filteredResults.map((device, deviceIndex) => (
                                        <ListGroupItem key={`device-${device.deviceId}-${deviceIndex}`} style={{ padding: '2px' }}>

                                            <div className="col border ">
                                                <div className="d-flex flex-wrap align-items-center bg-light justify-content-between">
                                                    <div className="d-flex flex-wrap align-items-center">
                                                        <span className="list-title me-2">{highlightText('Map:', modalSearch)} {shouldHighlight('mapId', device.mapId) ? highlightText(device.mapId, modalSearch) : device.mapId}</span>
                                                        <span className="list-text me-2">{highlightText('Device:', modalSearch)} {shouldHighlight('deviceId', device.deviceId) ? highlightText(device.deviceId, modalSearch) : device.deviceId}</span>
                                                        {Object.entries(device).map(([key, value]) => {
                                                            if (key !== 'deviceId' && key !== 'mapId' && key !== 'ruleList') {
                                                                return (
                                                                    <span key={key} className="me-2">
                                                                        {highlightText(key === 'isCLI' ? 'Source of Creation' : key, modalSearch)}:
                                                                        <strong>
                                                                            {key === 'isCLI'
                                                                                ? (value ? 'others' : 'nms')
                                                                                : (value
                                                                                    ? (shouldHighlight(key, value) ? highlightText(value.toString(), modalSearch) : value.toString())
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
                                                        {device.ruleList && device.ruleList.map((rule, ruleIndex) => (
                                                            <div key={`rule-${rule.ruleId}-${ruleIndex}`} className=" pt-1">
                                                                <div className="row">
                                                                    <div className="col-1">
                                                                        <span className="fs-14">{highlightText('Rule ID:', modalSearch)} <strong>{shouldHighlight('ruleId', rule.ruleId) ? highlightText(rule.ruleId, modalSearch) : rule.ruleId}</strong></span>
                                                                    </div>
                                                                    <div className="col-10">
                                                                        {modalSearch ? (
                                                                            Object.entries(rule).map(([key, value]) =>
                                                                                key !== 'ruleId' && (
                                                                                    <span key={key} className="me-2 d-inline-block">
                                                                                        <strong>{highlightText(key, modalSearch)}:</strong> {shouldHighlight(key, value) ? highlightText(value ? value.toString() : 'N/A', modalSearch) : (value ? value.toString() : 'N/A')}
                                                                                    </span>
                                                                                )
                                                                            )
                                                                        ) : (
                                                                            <>
                                                                                <span className="me-2 d-inline-block"><strong>Counters:</strong> {rule.counters || 'N/A'}</span>
                                                                                <span className="me-2 d-inline-block"><strong>Match All:</strong> {rule.matchAll || 'N/A'}</span>
                                                                                <span className="me-2 d-inline-block"><strong>Stats:</strong> {rule.stats || 'N/A'}</span>
                                                                                <span className="me-2 d-inline-block"><strong>Action:</strong> {rule.action || 'N/A'}</span>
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
                        <div className="col-12">
                            <Input
                                style={{ borderRadius: '30px' }}
                                className="form-control w-100"
                                type="text"
                                placeholder="Search within results..."
                                value={modalSearch}
                                onChange={(e) => setModalSearch(e.target.value)}
                            />
                        </div>
                        {/* <div className="d-flex flex-wrap">
                        <div className="form-check me-2">
                            <input className="form-check-input" type="radio" name="radioOptions" id="radioOption1" value="option1" />
                            <label className="form-check-label" htmlFor="radioOption1">
                                Value
                            </label>
                        </div>
                        <div className="form-check me-2">
                            <input className="form-check-input" type="radio" name="radioOptions" id="radioOption2" value="option2" />
                            <label className="form-check-label" htmlFor="radioOption2">
                                Attribute
                            </label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="radioOptions" id="radioOption3" value="option3" />
                            <label className="form-check-label" htmlFor="radioOption3">
                                All
                            </label>
                        </div>
                    </div> */}
                        <Button color={selectedFilters.all ? "success" : "light"} size="sm" className="  bg-gradient btn-border m-1" onClick={() => toggleFilter('all')}>
                            All
                        </Button>
                        <Button color={selectedFilters.device ? "success" : "light"} size="sm" className="  bg-gradient btn-border m-1" onClick={() => toggleFilter('device')}>
                            Devices
                        </Button>
                        <Button color={selectedFilters.map ? "success" : "light"} size="sm" className=" bg-gradient btn-border m-1" onClick={() => toggleFilter('map')}>
                            Maps
                        </Button>
                        <Button color={selectedFilters.rule ? "success" : "light"} size="sm" className="  bg-gradient btn-border m-1" onClick={() => toggleFilter('rule')}>
                            Rules
                        </Button>
                        <Button color={selectedFilters.filter ? "success" : "light"} size="sm" className=" bg-gradient btn-border m-1" onClick={() => toggleFilter('filter')}>
                            Filters
                        </Button>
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