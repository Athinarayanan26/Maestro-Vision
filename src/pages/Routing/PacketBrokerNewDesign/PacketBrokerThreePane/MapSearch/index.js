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
            } else if (selectedFilters.filter) {
                return device.ruleList?.some(rule =>
                    Object.values(rule).some(value =>
                        value && value.toString().toLowerCase().includes(searchLower)
                    )
                );
            }
            return false;
        });

        const shouldHighlight = (key, value) => {
            if (selectedFilters.all) return true;
            if (selectedFilters.device && key === 'deviceId') return true;
            if (selectedFilters.map && key === 'mapId') return true;
            if (selectedFilters.rule && key === 'ruleId') return true;
            if (selectedFilters.filter) return true;
            return false;
        };

        return (
            <div className="d-flex justify-content-between align-items-center">
                <div className="col-10 border" style={{ minHeight: '100%', maxHeight: '70vh', overflowY: 'auto' }}>
                    <div>
                        <ListGroup>
                            {filteredResults.length === 0 ? (
                                <ListGroupItem className="text-center">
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
                                        <ListGroupItem key={`device-${device.deviceId}-${deviceIndex}`} tag="a" to="#" className="list-group-item-action">
                                            <div className="float-end">&nbsp;&nbsp;
                                                <Button color="primary" className="rounded-pill bg-gradient btn-border" size="sm" onClick={() => handleMapSelect(device)}> <i className="ri-pencil-line"></i></Button>
                                            </div>
                                            <div className="row border">
                                                <div className="col-3">
                                                    <h5 className="list-title fs-15 mb-1">Map ID: {shouldHighlight('mapId', device.mapId) ? highlightText(device.mapId, modalSearch) : device.mapId}</h5>
                                                    <p className="list-text mb-0 fs-12">Device ID: {shouldHighlight('deviceId', device.deviceId) ? highlightText(device.deviceId, modalSearch) : device.deviceId}</p>
                                                </div>
                                                <div className="col-9 d-flex flex-wrap">
                                                    {Object.entries(device).map(([key, value]) => {
                                                        if (key !== 'deviceId' && key !== 'mapId' && key !== 'ruleList' && value && value.toString().toLowerCase().includes(modalSearch.toLowerCase())) {
                                                            return (
                                                                <span key={key} className="mb-1 me-3">
                                                                    <strong>{key === 'isCLI' ? 'Source of Creation' : key}:</strong> {key === 'isCLI' ? (value ? 'others' : 'nms') : (value ? (shouldHighlight(key, value) ? highlightText(value.toString(), modalSearch) : value.toString()) : 'N/A')}
                                                                </span>
                                                            );
                                                        }
                                                        return null;
                                                    })}
                                                </div>
                                                <div className="col-12 border p-1" >
                                                    <SimpleBar style={{ maxHeight: '200px', overflowY: 'auto' }} >
                                                        {device.ruleList && device.ruleList.map((rule, ruleIndex) => (
                                                            <div key={`rule-${rule.ruleId}-${ruleIndex}`} className="border pt-1">
                                                                <div className="row">
                                                                    <div className="col-1">
                                                                        <span className="fs-14">Rule ID: <strong>{shouldHighlight('ruleId', rule.ruleId) ? highlightText(rule.ruleId, modalSearch) : rule.ruleId}</strong></span>
                                                                    </div>
                                                                    <div className="col-10">
                                                                        {Object.entries(rule).map(([key, value]) =>
                                                                            key !== 'ruleId' && value && value.toString().toLowerCase().includes(modalSearch.toLowerCase()) && (
                                                                                <span key={key} className="me-2 d-inline-block">
                                                                                    <strong>{key}:</strong> {shouldHighlight(key, value) ? highlightText(value ? value.toString() : 'N/A', modalSearch) : (value ? value.toString() : 'N/A')}
                                                                                </span>
                                                                            )
                                                                        )}
                                                                    </div>
                                                                    <div className="col-1">
                                                                        <Button color="primary" size="sm" className="rounded-pill bg-gradient btn-border" onClick={() => handleRuleEdit({ ruleId: rule?.ruleId, mapId: device?.mapId, deviceId: device?.deviceId, mapData: device })}>
                                                                            <i className="ri-pencil-line"></i>
                                                                        </Button>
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
                <div className="col-2 gap-2 p-1">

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
                    <Button color={selectedFilters.device ? "primary" : "light"} size="sm" className="rounded-pill btn-label bg-gradient btn-border m-1" onClick={() => toggleFilter('device')}>
                        <i className="ri-device-line label-icon align-middle fs-16 me-2"></i> Device
                    </Button>
                    <Button color={selectedFilters.map ? "primary" : "light"} size="sm" className="rounded-pill btn-label bg-gradient btn-border m-1" onClick={() => toggleFilter('map')}>
                        <i className="ri-filter-line label-icon align-middle fs-16 me-2"></i> Map
                    </Button>
                    <Button color={selectedFilters.rule ? "primary" : "light"} size="sm" className="rounded-pill btn-label bg-gradient btn-border m-1" onClick={() => toggleFilter('rule')}>
                        <i className="ri-filter-line label-icon align-middle fs-16 me-2"></i> Rule
                    </Button>
                    <Button color={selectedFilters.filter ? "primary" : "light"} size="sm" className="rounded-pill btn-label bg-gradient btn-border m-1" onClick={() => toggleFilter('filter')}>
                        <i className="ri-filter-line label-icon align-middle fs-16 me-2"></i> Filters
                    </Button>
                    <Button color={selectedFilters.all ? "primary" : "light"} size="sm" className="rounded-pill btn-label bg-gradient btn-border m-1" onClick={() => toggleFilter('all')}>
                        <i className="ri-error-warning-line label-icon align-middle fs-16 me-2"></i> All
                    </Button>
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