import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { CardBody, Row, Col, Input, Button, ListGroup, ListGroupItem, Pagination, PaginationItem, PaginationLink } from 'reactstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { DOMAIN, PORT_8081, PROTOCOL } from '../../../../../../helpers/url_helper';
import { getMapByDeviceIDData, deleteRuleData } from '../../../../../../store/actions';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaPencilAlt, FaRegTrashAlt, FaEye } from "react-icons/fa";
import { UncontrolledTooltip } from "reactstrap";
import '../../styles/reactflow.css';

const MapInfo = ({ onEditClick, handleCloseClick }) => {
    const { setEditMap, deviceId, isAdmin, setEditRuleData, setShowMapConfig, setCardHeaderTab, setShowRuleConfig } = useAdvancedPacketBroker();
    const mapList = useSelector((state) => state.PacketProker_reducer?.mapList || []);
    const [searchTerm, setSearchTerm] = useState('');
    const [mapsCount, setMapsCount] = useState(0);
    const [searchedMapRuleData, setSearchedMapRuleData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchMapRuleData = async () => {
            try {
                const response = await axios.post(
                    `${PROTOCOL}://localhost:${PORT_8081}/device/maprule`,
                    { deviceId: deviceId },
                    {
                        headers: {
                            'Content-Type': 'application/json',
                            'Access-Control-Allow-Origin': '*'
                        }
                    }
                );
                setMapsCount(response?.map((map) => map?.mapId).length);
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

    const filteredData = useMemo(() => {
        return searchedMapRuleData.filter((map) => {
            const mapMatches = map.mapId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (map.description && map.description.toLowerCase().includes(searchTerm.toLowerCase()));

            const matchingRules = map.ruleList.filter(rule =>
                Object.values(rule).some(value =>
                    value && String(value).toLowerCase().includes(searchTerm.toLowerCase())
                )
            );

            return mapMatches || matchingRules.length > 0;
        }).map(map => ({
            ...map,
            ruleList: map.ruleList.filter(rule =>
                Object.values(rule).some(value =>
                    value && String(value).toLowerCase().includes(searchTerm.toLowerCase())
                )
            )
        }));
    }, [searchedMapRuleData, searchTerm]);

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

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const paginatedData = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return filteredData.slice(startIndex, endIndex);
    }, [filteredData, currentPage]);

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    return (
        <div className='p-1'>
            <Row>
                <div>
                    <div className="hstack gap-2">
                        <strong>Total Map:{mapsCount}</strong>
                        <Input
                            type="text"
                            placeholder="Search by Map, Rule, qualifiers"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <div className="vr"></div>
                        {isAdmin && (
                            <Button className='mapcreatebtn' size="sm" onClick={() => handleCreateMap()}>Add Map</Button>
                        )}
                        <div className="vr"></div>
                        {/* {isAdmin && (
                            <Button style={{ float: 'right' }} className='mapcreatebtn' size="sm" onClick={() => handleCloseClick()}> Close</Button>
                        )} */}
                    </div>
                </div>
            </Row>
            <Row>
                {paginatedData.map((map, index) => (
                    <Col md="6" key={`${index}-map`}>
                        <ListGroup className="mt-2">
                            <ListGroupItem className="p-1 mb-2">
                                <ul style={{ listStyleType: 'circle' }}>
                                    <li className='p-0'>
                                        <span className="text-primary"><strong>{highlightText(map.mapId, searchTerm)}</strong></span> : {highlightText(map.description || 'N/A', searchTerm)}
                                        {isAdmin ?
                                            <span style={{ float: 'right' }}>
                                                <FaPencilAlt style={{ color: 'green', cursor: 'pointer', marginLeft: '10px' }} onClick={() => handleEdit(map.mapId)} />
                                                <FaRegTrashAlt style={{ color: 'red', cursor: 'pointer', marginLeft: '10px' }} onClick={() => handleDeleteFilter(map?.mapId)} />
                                            </span> :
                                            <FaEye style={{ color: 'green', cursor: 'pointer', marginLeft: '10px', float: 'right' }} onClick={() => handleEdit(map.mapId)} />
                                        }
                                        {map.ruleList.length > 0 && (
                                            <ul className='p-0'>
                                                {map.ruleList.map((rule, ruleIndex) => (
                                                    <li key={`${ruleIndex}-rule`}>
                                                        <span className="text-primary"><strong>{highlightText(rule.ruleId || 'N/A', searchTerm)}</strong></span> , action: {highlightText(rule.action || 'N/A', searchTerm)} , stats: {highlightText(rule.stats || 'N/A', searchTerm)}
                                                        {isAdmin ?
                                                            <span style={{ float: 'right' }}>
                                                                <FaPencilAlt style={{ color: 'green', cursor: 'pointer', marginLeft: '10px' }} onClick={() => handleEditRule(rule.ruleId, map.mapId)} />
                                                                <FaRegTrashAlt style={{ color: 'red', cursor: 'pointer', marginLeft: '10px' }} onClick={() => handleDeleteRule(rule.ruleId, map.mapId)} />
                                                            </span> :
                                                            <FaEye style={{ color: 'green', cursor: 'pointer', marginLeft: '10px' }} onClick={() => handleEditRule(rule.ruleId, map.mapId)} />
                                                        }
                                                        {searchTerm && (
                                                            <ul style={{ listStyleType: 'square' }} id='qualifiers'>
                                                                {Object.entries(rule).map(([key, value]) => {
                                                                    if (!['ruleId', 'srcmac', 'destmac', 'ethertype', 'innervlan', 'outervlan', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'protocol'].includes(key) &&
                                                                        value &&
                                                                        (String(key).toLowerCase().includes(searchTerm.toLowerCase()) || String(value).toLowerCase().includes(searchTerm.toLowerCase()))) {
                                                                        return (
                                                                            <li key={key}>
                                                                                {key}: {highlightText(value || 'N/A', searchTerm)}
                                                                            </li>
                                                                        );
                                                                    }
                                                                    return null;
                                                                })}
                                                                <Row>
                                                                    <Col md="4">
                                                                        <li>L2:</li>
                                                                        <ul>
                                                                            {['srcmac', 'destmac', 'ethertype', 'innervlan', 'outervlan'].map(key => {
                                                                                let displayKey = key;
                                                                                switch (key) {
                                                                                    case 'srcmac': displayKey = 'Source Mac'; break;
                                                                                }
                                                                                return (
                                                                                    <li key={key}>
                                                                                        {displayKey}: {highlightText(rule[key] || 'N/A', searchTerm)}
                                                                                    </li>
                                                                                );
                                                                            })}
                                                                        </ul>
                                                                    </Col>
                                                                    <Col md="4">
                                                                        <li>L3:</li>
                                                                        <ul>
                                                                            {['ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl'].map(key => {
                                                                                let displayKey = key;
                                                                                switch (key) {
                                                                                    case 'ipdst': displayKey = 'Destination Ip'; break;
                                                                                    case 'ipsrc': displayKey = 'Source Ip'; break;
                                                                                    case 'srcipv6': displayKey = 'Source Ip V6'; break;
                                                                                    case 'smask': displayKey = 'Source Mask'; break;
                                                                                    case 'dstipv6': displayKey = 'Destination Ip V6'; break;
                                                                                    case 'dmask': displayKey = 'Destination Mask'; break;
                                                                                }
                                                                                return (
                                                                                    <li key={key}>
                                                                                        {displayKey}: {highlightText(rule[key] || 'N/A', searchTerm)}
                                                                                    </li>
                                                                                );
                                                                            })}
                                                                        </ul>
                                                                    </Col>
                                                                    <Col md="4">
                                                                        <li>L4:</li>
                                                                        <ul>
                                                                            {['src_l4port', 'dst_l4port', 'protocol'].map(key => {
                                                                                let displayKey = key;
                                                                                switch (key) {
                                                                                    case 'src_l4port': displayKey = 'Source L4 Port'; break;
                                                                                    case 'dst_l4port': displayKey = 'Destination L4 Port'; break;
                                                                                }
                                                                                return (
                                                                                    <li key={key}>
                                                                                        {displayKey}: {highlightText(rule[key] || 'N/A', searchTerm)}
                                                                                    </li>
                                                                                );
                                                                            })}
                                                                        </ul>
                                                                    </Col>
                                                                </Row>
                                                            </ul>
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                </ul>
                            </ListGroupItem>
                        </ListGroup>
                    </Col>
                ))}
            </Row>
            <Pagination>
                <PaginationItem disabled={currentPage <= 1}>
                    <PaginationLink
                        onClick={() => handlePageChange(currentPage - 1)}
                        previous
                    />
                </PaginationItem>
                {[...Array(totalPages)].map((page, i) => (
                    <PaginationItem active={i + 1 === currentPage} key={i}>
                        <PaginationLink onClick={() => handlePageChange(i + 1)}>
                            {i + 1}
                        </PaginationLink>
                    </PaginationItem>
                ))}
                <PaginationItem disabled={currentPage >= totalPages}>
                    <PaginationLink
                        onClick={() => handlePageChange(currentPage + 1)}
                        next
                    />
                </PaginationItem>
            </Pagination>
        </div>
    );
};

export default MapInfo;