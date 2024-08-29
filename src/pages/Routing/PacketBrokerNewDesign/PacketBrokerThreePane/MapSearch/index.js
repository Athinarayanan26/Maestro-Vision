import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { Input, Button, Modal, ModalHeader, ModalBody } from "reactstrap";
import { useAdvancedPacketBroker } from "../Context/Context";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import "../styles/MapSearch.css";
import { getInterfaceData } from "../../../../../store/Interfaces/action";
import { getMapByDeviceIDData } from "../../../../../store/actions";
import { GET_RULE_DATA_BY_ID } from "../../../../../helpers/url_helper";
import axios from "axios";

const MapSearch = () => {
    const dispatch = useDispatch();
    const [search, setSearch] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [searchResults, setSearchResults] = useState([]);
    const [openItems, setOpenItems] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const itemsPerPage = 5;
    const dropdownRef = useRef(null);
    const [modal_scroll, setmodal_scroll] = useState(false);
    const { setCollapseConfigPane, setCollapseInterface, setSearchedMapData, setEditMap, setConfTab, setConfigModal, setEditRuleData, setDeviceId } = useAdvancedPacketBroker();
    const mapList = useSelector(state => state.PacketProker_reducer?.mapList);
    const { interfaceData } = useSelector((state) => ({
        interfaceData: state.Interface_reducer.interfaceData?.interfaceList,
    }));
    const handleRefresh = useCallback(() => {
        setCollapseConfigPane(false);
        setCollapseInterface(false);
    }, [setCollapseConfigPane, setCollapseInterface]);

    const handleSearch = useCallback(() => {
        fetchData(1);
    }, []);

    const toggleItem = useCallback((index) => {
        setOpenItems(prevState => ({
            ...prevState,
            [index]: !prevState[index]
        }));
    }, []);

    const handleMapSelect = useCallback((mapData) => {
        console.log('mapData', mapData);
        dispatch(getInterfaceData(mapData?.deviceId));
        dispatch(getMapByDeviceIDData({ deviceId: mapData?.deviceId }));
        setEditMap(mapData);
        setDeviceId(mapData?.deviceId);
        setConfTab('1');
        setConfigModal(true);
    }, [setSearchedMapData, setDeviceId]);

    const fetchData = useCallback(async (page) => {
        try {
            const response = await axios.post('http://localhost:8081/device/maprulepage', {
                pageNo: page,
                pageSize: itemsPerPage,
            });
            setSearchResults(response.devices);
            setTotalPages(Math.ceil(response.totalItems / itemsPerPage));
            setCurrentPage(page);
            //  setDropdownOpen(true);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }, [itemsPerPage]);

    useEffect(() => {
        fetchData(1);
    }, [fetchData]);

    const highlightText = useCallback((text, highlight) => {
        if (!highlight.trim()) {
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

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            fetchData(currentPage + 1);
        }
    };
    function tog_scroll() {
        setmodal_scroll(!modal_scroll);
    }
    const onEditRules = async (data) => {
        const apiUrl = GET_RULE_DATA_BY_ID;
        const requestData = {
            mapId: data?.mapId,
            ruleId: data?.ruleId,
            deviceId: data?.deviceId,
        };

        axios
            .post(apiUrl, requestData)
            .then((response) => {
                setEditRuleData(response);

            })
            .catch((error) => {
                console.error("API error:", error);
            });
        setConfigModal(true);
        setDeviceId(data?.deviceId);
        setConfTab("2");
    };
    const handleRuleEdit = useCallback((ruleId) => {
        dispatch(getInterfaceData(ruleId?.deviceId));
        onEditRules({
            ruleId: ruleId?.ruleId,
            deviceId: ruleId?.deviceId,
            mapId: ruleId?.mapId
        });
    }, [dispatch, interfaceData, mapList]);
    const renderSearchResults = useMemo(() => {
        return searchResults?.map((device, index) => (
            <div key={`device-${device?.deviceId}-${index}`} className="dropdown-item">
                <div onClick={() => toggleItem(index)} style={{ cursor: 'pointer' }}>
                    <h6>IP: {highlightText(device?.deviceId, search)}</h6>
                    <div className="d-flex justify-content-between align-items-start">
                        <div>

                            <div key={`map-${device?.deviceId}-${device?.mapId}-${index}`} className="mb-2">
                                <p>
                                    Map ID: {highlightText(device?.mapId, search)}
                                    <button
                                        className="ms-2 btn btn-sm btn-outline-secondary"
                                        onClick={() => handleMapSelect(device)}
                                    >
                                        Edit
                                    </button>
                                </p>
                                <ul className="list-unstyled">
                                    {device?.ruleList?.map((rule, ruleIndex) => (
                                        <li key={`rule-${device?.deviceId}-${device?.mapId}-${rule?.ruleId}-${ruleIndex}`}>
                                            Rule ID: {highlightText(rule?.ruleId, search)}
                                            <button
                                                className="ms-2 btn btn-sm btn-outline-secondary"
                                                onClick={() => handleRuleEdit({ ruledata: rule, mapdata: device, deviceId: device?.deviceId })}
                                            >
                                                Edit
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                        </div>
                        {/* <div>
                            <h6>Matching Found:</h6>
                            <p>{highlightText(device || 'N/A', search)}</p>
                        </div> */}
                    </div>
                </div>
                <hr />
            </div>
        ));
    }, [searchResults, openItems, highlightText, handleMapSelect, toggleItem, handleRuleEdit, search]);

    return (
        <React.Fragment>
            <div className="hstack gap-1" ref={dropdownRef}>
                <Input
                    className="form-control me-auto d-flex"
                    type="text"
                    placeholder="Search Device ID, Map ID, or Rule ID..."
                    id="search-allDevice__maps"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onClick={() => setDropdownOpen(true)}
                />
                <Button color="primary" onClick={() => { handleSearch(); tog_scroll() }} id="searchTooltip">
                    <i className="ri-search-line"></i>
                </Button>
                <div className="vr"></div>
                <Button color="secondary" outline onClick={handleRefresh} id="refreshTooltip">
                    <i className="ri-refresh-line"></i>
                </Button>
            </div>

            <Modal
                isOpen={modal_scroll}
                toggle={() => {
                    tog_scroll();
                }}
                scrollable={true}
                id="exampleModalScrollable"
            >
                <ModalHeader className="modal-title" id="exampleModalScrollableTitle" toggle={() => {
                    tog_scroll();
                }}>
                    <Input
                        className="form-control me-auto d-flex"
                        type="text"
                        placeholder="Search Device ID, Map ID, or Rule ID..."
                        id="search-allDevice__maps"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onClick={() => setDropdownOpen(true)}
                    />
                </ModalHeader>
                <ModalBody>
                    {renderSearchResults}
                    {currentPage < totalPages && (
                        <div className="text-center mt-2">
                            <Button color="primary" onClick={handleNextPage}>
                                <i className="ri-arrow-down-s-line"></i> Load More
                            </Button>
                        </div>
                    )}
                </ModalBody>
            </Modal>


        </React.Fragment>
    );
};

export default React.memo(MapSearch);