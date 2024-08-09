import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Card, CardBody, Row, Col, Input, Button, ListGroup, ListGroupItem } from 'reactstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useAdvancedPacketBroker } from '../Context/Context';
import { DOMAIN, ENVIRONMENT_URL, PORT_8081, PROTOCOL } from '../../../../../helpers/url_helper';
import { getMapByDeviceIDData, deleteRuleData } from '../../../../../store/actions';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaPencilAlt, FaRegTrashAlt, FaEye } from "react-icons/fa";
import { UncontrolledTooltip } from 'reactstrap';
import '../styles/reactflow.css';
const MapsnRuleList = ({ onEditClick }) => {
    const { setEditMap, deviceId, isAdmin, setEditRuleData, setShowMapConfig, setCardHeaderTab, setShowRuleConfig } = useAdvancedPacketBroker();
    const mapList = useSelector((state) => state.PacketProker_reducer?.mapList || []);
    const [searchTerm, setSearchTerm] = useState('');
    const [mapsCount, setMapsCount] = useState(0);
    const [searchedMapRuleData, setSearchedMapRuleData] = useState([]);
    const dispatch = useDispatch();

    useEffect(() => {
        if (deviceId) {
        const fetchMapRuleData = async () => {
            try {
                const response = await axios.post(
                    `${PROTOCOL}://localhost:${PORT_8081}/device/maprule`,
                    { deviceId: deviceId },
                   
                );
                setMapsCount(response?.map((map) => map?.mapId).length);
                setSearchedMapRuleData(response);
            } catch (error) {
                console.error("Error fetching map rule data:", error);
            }
        };

        fetchMapRuleData();
    }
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
    return (
        <React.Fragment>                           
                    <div className=' mt-2'  style={{ height: '100%' }}>

                        <Row>
                            <Col>
                                <Input
                                    id='searchbymaprulesconfig'
                                    type="text"
                                    placeholder="Search by Map, Rule, qualifiers"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <ListGroup >
                                    {filteredData.map((map, index) => (
                                        <ListGroupItem key={`${index}-map`} className="p-2">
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
                                                                        <ul style={{ listStyleType: 'square' }} id={`qualifiers-${map.mapId}-${rule.ruleId}`}>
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
                                                                        </ul>
                                                                    )}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </li>
                                            </ul>
                                        </ListGroupItem>
                                    ))}
                                </ListGroup>
                            </Col>
                        </Row>
                    </div>                          
        </React.Fragment>
    );
};

export default MapsnRuleList;