import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { CardBody, Row, Col, Table, Input, Pagination, PaginationItem, PaginationLink, Button, Collapse } from 'reactstrap';
import { useSelector, useDispatch } from 'react-redux';
import { sampleData } from './sample-data';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { DOMAIN, PORT_8081, PROTOCOL, GET_MAP_RULE_SEARCHED_DATA } from '../../../../../../helpers/url_helper';
import { getMapByDeviceIDData, getSearchedMapRule, deleteRuleData } from '../../../../../../store/actions';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaPencilAlt, FaRegTrashAlt, FaAngleDown, FaAngleUp, FaRegEye, FaEye, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { UncontrolledTooltip } from "reactstrap";
import '../../CanvasPane/styles/reactflow.css';

const MapInfo = ({ onEditClick }) => {
    const { setEditMap, deviceId, isAdmin, setEditRuleData, setShowMapConfig, setCardHeaderTab, setShowRuleConfig , setCollapseConfigPane , collapseConfigPane } = useAdvancedPacketBroker();
    const mapList = useSelector((state) => state.PacketProker_reducer?.mapList || []);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [rulePage, setRulePage] = useState({});
    const itemsPerPage = 5;
    const dispatch = useDispatch();
    const [searchedMapRuleData, setSearchedMapRuleData] = useState([]);

    const [openCollapse, setOpenCollapse] = useState({});

    useEffect(() => {

        const fetchMapRuleData = async () => {
            try {
                const response = await axios.post(
                    `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/maprule`,
                    { deviceId: deviceId },
                    {
                        headers: {
                            'Content-Type': 'application/json',
                            'Access-Control-Allow-Origin': '*'
                        }
                    }
                );
                setSearchedMapRuleData(response);
            } catch (error) {
                console.error("Error fetching map rule data:", error);

            }
        };

        fetchMapRuleData();
    }, [deviceId]);

    const handleDeleteFilter = useCallback(async (mapId) => {
        const requestBody = {
            mapId: mapId,
            deviceId: deviceId
        };

        try {
            const response = await axios.delete(
                `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`,
                {
                    data: requestBody,
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            if (response?.statusCode === 200) {
                toast.success(response.message);
                dispatch(getMapByDeviceIDData({ deviceId: deviceId }));
            } else {
                toast.error(response.message);
            }
        } catch (error) {
            toast.error("An error occurred while deleting the map");
        }
    }, [deviceId, dispatch]);

    const uniqueMapsWithRules = useMemo(() => {
        return searchedMapRuleData.map(map => ({
            ...map,
            ruleIds: map.ruleList.map(rule => rule.ruleId)
        }));
    }, [searchedMapRuleData]);

    const filteredData = useMemo(() => {
        return uniqueMapsWithRules.filter((map) => {
            const searchableFields = [
                map.mapId,
                ...map.ruleList.flatMap(rule => [
                    rule.ruleId,
                    rule.action,
                    rule.ipdst,
                    rule.ttl,
                    rule.protocol,
                    rule.counters,
                    rule.priority,
                    rule.stats,
                    rule.srcmac,
                    rule.destmac,
                    rule.ethertype,
                    rule.ipsrc,
                    rule.srcipv6,
                    rule.smask,
                    rule.dstipv6,
                    rule.dmask,
                    rule.src_l4port,
                    rule.dst_l4port
                ])
            ];
            const isMatch = searchableFields.some(field =>
                field && String(field).toLowerCase().includes(searchTerm.toLowerCase())
            ) || Object.keys(map).some(key =>
                key.toLowerCase().includes(searchTerm.toLowerCase())
            );
            if (isMatch) {
                setOpenCollapse(prevState => ({
                    ...prevState,
                    [map.mapId]: true
                }));
            }
            return isMatch;
        });
    }, [uniqueMapsWithRules, searchTerm]);

    const handleRulePageChange = (mapId, pageNumber) => {
        setRulePage(prevState => ({
            ...prevState,
            [mapId]: pageNumber
        }));
    };

    const getTotalRulePages = (rules) => {
        const itemsPerPage = 5; 
        return Math.ceil(rules.length / itemsPerPage);
    };
const handleClose = () => {
    setCollapseConfigPane(!collapseConfigPane)
}
    const highlightText = (text, highlight) => {
        if (!highlight.trim()) {
            return <span>{text}</span>;
        }
        const regex = new RegExp(`(${highlight})`, 'gi');
        const parts = text.split(regex);
        return (
            <span>
                {parts.filter(String).map((part, i) => {
                    return regex.test(part) ? (
                        <mark key={i} style={{ backgroundColor: 'yellow' }}>{part}</mark>
                    ) : (
                        <span key={i}>{part}</span>
                    );
                })}
            </span>
        );
    };

    const renderPaginatedRules = (map) => {
        const itemsPerPage = 5;
        const currentPage = rulePage[map.mapId] || 1;
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;

        const filteredRules = map.ruleList.filter(rule =>
            Object.entries(rule).some(([key, value]) =>
            (key.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (value && String(value).toLowerCase().includes(searchTerm.toLowerCase())))
            )
        );

        return (
            <>
                <tr>
                    <th style={{ padding: '0.35rem 0.6rem !important', border: 'none' }}>Rule ID</th>
                    <th style={{ padding: '0.35rem 0.6rem !important', border: 'none' }}>Qualifiers</th>
                    <th style={{ padding: '0.35rem 0.6rem !important', border: 'none', width: '10px' }}>Actions</th>
                </tr>
                {filteredRules.slice(startIndex, endIndex).map((rule, index) => {
                    return (
                        <>
                            <tr key={`${index}-rule`} style={{ padding: '0.35rem 0.6rem !important', border: 'none' }}>
                                <td style={{ padding: '0.35rem 0.6rem !important', border: 'none' }}>{highlightText(rule.ruleId, searchTerm)}</td>
                                <td style={{ padding: '0.35rem 0.6rem !important', border: 'none' }}>
                                    {Object.entries(rule).map(([key, value]) => {
                                        if (key !== 'ruleId' && value !== null) {
                                            let displayKey = key;
                                            switch (key) {
                                                case 'ipdst': displayKey = 'destination ip'; break;
                                                case 'srcmac': displayKey = 'source mac'; break;
                                                case 'ipsrc': displayKey = 'source ip'; break;
                                                case 'srcipv6': displayKey = 'source ip v6'; break;
                                                case 'smask': displayKey = 'source mask'; break;
                                                case 'dstipv6': displayKey = 'destination ip v6'; break;
                                                case 'dmask': displayKey = 'destination mask'; break;
                                                case 'src_l4port': displayKey = 'source l4 port'; break;
                                                case 'dst_l4port': displayKey = 'destination l4 port'; break;
                                            }
                                            return (
                                                <div key={key}><b>{highlightText(displayKey, searchTerm)}</b>: {highlightText(String(value), searchTerm)}</div>
                                            );
                                        }
                                        return null;
                                    })}
                                </td>
                                <td style={{ padding: '0.35rem 0.6rem !important', border: 'none', width: '10px' }}>
                                    <FaPencilAlt style={{ color: 'green', cursor: 'pointer', opacity: '0.5' }} onClick={() => handleEditRule(rule.ruleId, map.mapId)} />&nbsp;
                                    <FaRegTrashAlt style={{ color: 'red', cursor: 'pointer', opacity: '0.5' }} onClick={() => handleDeleteRule(rule.ruleId, map.mapId)} />
                                </td>
                            </tr>
                            {index < filteredRules.slice(startIndex, endIndex).length - 1 && (
                                <tr>
                                    <td colSpan="3" style={{ padding: '0', border: 'none' }}>
                                        <hr style={{ margin: '0', borderTop: '1px solid #000000' }} />
                                    </td>
                                </tr>
                            )}
                        </>
                    );
                })}
            </>
        );
    };

    const handleEditRule = async (ruleId, mapId) => {
        const mapData = mapList.find(map => map.mapId === mapId);
        setEditMap(mapData);
        setCardHeaderTab("2");
        setShowMapConfig(true);
        setShowRuleConfig(true);
        const apiUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/rule/id`;

        const requestData = {
            mapId: mapId,
            ruleId: ruleId?.toString(),
            deviceId: deviceId,
        };

        try {
            const response = await axios.post(apiUrl, requestData);
            setEditRuleData(response);
        } catch (error) {
            console.error("API error:", error);
        }
    };

    const handleDeleteRule = (ruleid, mapId) => {
        let ruleDataForDelete = {
            mapId: mapId,
            ruleId: ruleid.toString(),
            deviceId: deviceId,
        };
        dispatch(deleteRuleData(ruleDataForDelete));
    };
    const paginatedData = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredData.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredData, currentPage, itemsPerPage]);
    const totalPages = Math.ceil((filteredData.length || 0) / itemsPerPage);

    const handleEdit = (mapId) => {
        const map = mapList?.find((map) => map.mapId === mapId);
        setEditMap(map);
        setCardHeaderTab("1");
        onEditClick();
    };
    const handleCreateMap = () => {
        setCardHeaderTab("1");
        setEditMap(null);
        onEditClick();
    };

    const toggleCollapse = (mapId) => {
        setOpenCollapse((prevState) => ({
            ...prevState,
            [mapId]: !prevState[mapId],
        }));
    };

    return (
        <div >
            <CardBody className='p-0 h-100'>
                <Row style={{ display: 'flex' }}>
                    <Col>
                        <div className='modeSwitcher'>
                            123
                        </div>
                    </Col>
                    <Col>
                        <div className='modeSwitcher' onClick={handleClose}> 
                            close
                        </div>
                    </Col>
                </Row>
                <Row style={{ display: 'flex' }}>
                    <Col>
                        <h5>
                            Total Map : {uniqueMapsWithRules.length}
                        </h5>
                        {isAdmin && (
                            <span style={{ float: 'right', right: '2px', position: 'absolute', top: '-6px' }}> <Button color="success" size="sm" onClick={() => handleCreateMap()}>New Map</Button></span>
                        )}
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <Input
                            id='searchbymaprulesconfig'
                            type="text"
                            placeholder="Search by Map ID, Rule ID, qualifiers, or keys..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <UncontrolledTooltip placement="bottom" target="searchbymaprulesconfig">
                            Filter by Map Id, Rule Id, qualifiers...
                        </UncontrolledTooltip>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <Table className="MapInfo-table mt-2" >
                            <thead>
                                <tr>
                                    <th style={{ fontSize: '12px', width: '42px', paddingLeft: '0px', paddingRight: '0px' }}>Map id</th>
                                    <th style={{ fontSize: '12px' }}>Rules</th>
                                    <th style={{ fontSize: '12px', width: '70px', paddingLeft: '3px' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedData.map((map, index) => (
                                    <>
                                        <tr style={{ padding: '0px' }} key={`${index}-map`}>
                                            <td className="align-middle" style={{ padding: '0.35rem 0.6rem !important', border: 'none' }}>{highlightText(map.mapId, searchTerm)}</td>
                                            <td className="align-middle" style={{ padding: '0.35rem 0.6rem !important', border: 'none' }}>
                                                {highlightText(map.ruleList.map((rule) => rule.ruleId).join(', '), searchTerm)}
                                            </td>
                                            <td className='col' style={{ padding: '0.35rem 0.6rem !important', border: 'none' }}>
                                                {isAdmin ? <FaPencilAlt style={{ color: 'green', cursor: 'pointer' }} onClick={() => handleEdit(map.mapId)} /> : <FaEye style={{ color: 'green', cursor: 'pointer' }} />}
                                                &nbsp;
                                                {isAdmin && (
                                                    <FaRegTrashAlt style={{ color: 'red', cursor: 'pointer' }} onClick={() => handleDeleteFilter(map?.mapId)} />
                                                )}
                                                {map.ruleList.length > 0 && (
                                                    <>&nbsp;<FaChevronDown style={{ cursor: 'pointer', fontSize: '14px', color: '#4b4b4b' }} onClick={() => toggleCollapse(map.mapId)} /></>
                                                )}
                                            </td>
                                        </tr>
                                        {map.ruleList.length > 0 && openCollapse[map.mapId] && (
                                            <tr style={{ padding: '0px', padding: '0.35rem 0.6rem !important', border: 'none' }}>
                                                <td colSpan="4" style={{ padding: '0px', padding: '0.35rem 0.6rem !important', border: 'none' }}>
                                                    <Collapse isOpen={openCollapse[map.mapId]}>
                                                        <Table size="sm" className="bg-light border border-primary">
                                                            <tbody>
                                                                {renderPaginatedRules(map)}
                                                            </tbody>
                                                        </Table>
                                                        <Pagination>
                                                            {/* Render pagination controls for rules */}
                                                            <PaginationItem disabled={rulePage[map.mapId] <= 1}>
                                                                <PaginationLink onClick={() => handleRulePageChange(map.mapId, rulePage[map.mapId] - 1)} previous />
                                                            </PaginationItem>
                                                            {[...Array(getTotalRulePages(map.ruleList))].map((_, index) => (
                                                                <PaginationItem active={index + 1 === rulePage[map.mapId]} key={index}>
                                                                    <PaginationLink onClick={() => handleRulePageChange(map.mapId, index + 1)}>
                                                                        {index + 1}
                                                                    </PaginationLink>
                                                                </PaginationItem>
                                                            ))}
                                                            <PaginationItem disabled={rulePage[map.mapId] >= getTotalRulePages(map.ruleList)}>
                                                                <PaginationLink onClick={() => handleRulePageChange(map.mapId, rulePage[map.mapId] + 1)} next />
                                                            </PaginationItem>
                                                        </Pagination>
                                                    </Collapse>
                                                </td>
                                            </tr>
                                        )}
                                    </>
                                ))}
                            </tbody>
                        </Table>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <Pagination>
                            <PaginationItem disabled={currentPage <= 1}>
                                <PaginationLink
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    previous
                                />
                            </PaginationItem>
                            {[...Array(totalPages)].map((page, index) => (
                                <PaginationItem active={index + 1 === currentPage} key={index}>
                                    <PaginationLink onClick={() => setCurrentPage(index + 1)}>
                                        {index + 1}
                                    </PaginationLink>
                                </PaginationItem>
                            ))}
                            <PaginationItem disabled={currentPage >= totalPages}>
                                <PaginationLink
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    next
                                />
                            </PaginationItem>
                        </Pagination>
                    </Col>
                </Row>
            </CardBody>
        </div>
    );
};


export default MapInfo;