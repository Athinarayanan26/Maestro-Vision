import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Table,
    Button,
    Row,
    Col,
    Spinner,
    Input,
    UncontrolledTooltip,
    PopoverBody,
    UncontrolledPopover,
} from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_GTPV2_CONFIG_DATA, UPDATE_GTPV2_CONFIG_DATA, GET_GTPV2_STATS_DATA, CLEAR_GTPV2_STATS } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';

const STATS_FIELDS = [
    "Change Notification Request Num",
    "Change Notification Response Num",
    "Create Indirect Dataforward Tunnel Req Num",
    "Create Session Request Num",
    "Downlinkdata Notification Ack Num",
    "Downlinkdata Notification Fail Num",
    "Downlinkdata Notification Num",
    "Gtpv2 Num",
    "Modify Bearer Request Num",
    "No Decode Num",
    "Pgw Dl Trigger Acknowledge Num", 
    "Pgw Dl Trigger Notification Num",
    "Piggyback",
    "Remote Ue Report Notification Num",
    "Resume Notification Num",
    "Stop Paging Indication Num",
    "Suspend Notification Num",
    "Tracesession Activation Num"
];

const GTPV2Combined = () => {
    const deviceId = useParams().id;
    const [gtpv2Config, setGtpv2Config] = useState({
        "GTPV2 Enable": 0
    });
    const { isAdmin } = useDeviceManagement();
    const [originalConfig, setOriginalConfig] = useState({});
    const [gtpv2Stats, setGtpv2Stats] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isClearing, setIsClearing] = useState(false);
    const [selectedStats, setSelectedStats] = useState({});
    const [selectAll, setSelectAll] = useState(false);
    const [hoveredRow, setHoveredRow] = useState(null);
    const [isHeaderHovered, setIsHeaderHovered] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [isTableLoading, setIsTableLoading] = useState(true);
    const [hasData, setHasData] = useState(false);
    const [isComponentActive, setIsComponentActive] = useState(true);
    const [statsFilter, setStatsFilter] = useState('');
    const [isFilterActive, setIsFilterActive] = useState(false);


    useEffect(() => {
        // Set component as active when mounted
        setIsComponentActive(true);

        // Initial data fetch
        fetchGtpv2Config();
        fetchGtpv2Stats();

        // Setup interval for stats refresh
        const statsInterval = setInterval(() => {
            if (isComponentActive) {
                fetchGtpv2Stats();
            }
        }, 10000);

        // Cleanup function
        return () => {
            setIsComponentActive(false);
            clearInterval(statsInterval);
        };
    }, []);

    const fetchGtpv2Config = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(GET_GTPV2_CONFIG_DATA, { deviceId });
            setGtpv2Config(response);
            setOriginalConfig(response);
            setHasChanges(false);
        } catch (error) {
            console.error('Error fetching GTPV2 config:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchGtpv2Stats = async () => {
        setIsTableLoading(true);
        try {
            const response = await axios.post(GET_GTPV2_STATS_DATA, { deviceId });

            // Create an object with all stats fields initialized to 0
            const defaultStats = STATS_FIELDS.reduce((acc, field) => ({
                ...acc,
                [field]: 0
            }), {});

            // Merge the response with default stats, ensuring all fields have at least 0
            const normalizedStats = {
                ...defaultStats,
                ...response
            };

            setGtpv2Stats(normalizedStats);
            setHasData(Object.keys(response || {}).length > 0);
        } catch (error) {
            console.error('Error fetching GTPV2 stats:', error);
            // Set all stats to 0 in case of error
            const defaultStats = STATS_FIELDS.reduce((acc, field) => ({
                ...acc,
                [field]: 0
            }), {});
            setGtpv2Stats(defaultStats);
            setHasData(false);
        } finally {
            setIsTableLoading(false);
        }
    };

    const handleInputChange = (value) => {
        setGtpv2Config(prevConfig => ({
            ...prevConfig,
            "GTPV2 Enable": value ? 1 : 0
        }));
        setHasChanges(true);
    };

    const handleSave = async () => {
        try {
            setIsSaving(true);
            const response = await axios.post(UPDATE_GTPV2_CONFIG_DATA, {
                deviceId,
                "isUpdate": true,
                "GTPV2 Enable": gtpv2Config["GTPV2 Enable"]
            });

            if (response?.statusCode === 200) {
                toast.success('Update successful', {
                    toastId: 'update-success',
                    pauseOnFocusLoss: false
                });
                await fetchGtpv2Config();
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Failed to update configuration';
                toast.error(errorMessage, {
                    toastId: 'update-error',
                    pauseOnFocusLoss: false
                });
                await fetchGtpv2Config();
            }
        } catch (error) {
            console.error('Error saving GTPV2 config:', error);
            toast.error('Failed to update configuration');
            await fetchGtpv2Config();
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        setGtpv2Config(originalConfig);
        setHasChanges(false);
    };


    const handleClearStats = async () => {
        try {
            setIsClearing(true);
            const statsToClear = Object.keys(selectedStats).filter(key => selectedStats[key]);
            const payload = {
                deviceId,
                "isUpdate": true,
                ...statsToClear.reduce((acc, stat) => ({ ...acc, [stat]: 0 }), {})
            };

            const response = await axios.post(CLEAR_GTPV2_STATS, payload);

            if (response?.statusCode === 200) {
                const successMessage = selectAll ?
                    'All stats cleared successfully' :
                    `Selected stats cleared successfully`;

                toast.success(successMessage, {
                    toastId: 'clear-success',
                    pauseOnFocusLoss: false
                });
                await fetchGtpv2Stats();
                setSelectedStats({});
                setSelectAll(false);
            } else {
                toast.error('Failed to clear stats');
            }
        } catch (error) {
            console.error('Error clearing GTPV2 stats:', error);
            toast.error('Failed to clear stats');
        } finally {
            setIsClearing(false);
        }
    };

    const handleSelectStat = (key) => {
        setSelectedStats(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
        setSelectAll(false);
    };

    const handleSelectAll = () => {
        const newSelectAll = !selectAll;
        setSelectAll(newSelectAll);
        const newSelectedStats = {};
        Object.keys(gtpv2Stats).forEach(key => {
            newSelectedStats[key] = newSelectAll;
        });
        setSelectedStats(newSelectedStats);
    };

    const hasSelectedStats = Object.values(selectedStats).some(value => value);

    const filteredStats = STATS_FIELDS.filter(field => 
        field.toLowerCase().includes(statsFilter.toLowerCase())
      );

      const handleRefresh = async () => {
        setRefreshing(true);
        try {
            await Promise.all([
                fetchGtpv2Config(),
                fetchGtpv2Stats()
            ]);
        } catch (error) {
            console.error('Error refreshing data:', error);
        } finally {
            setRefreshing(false);
        }
    };
      

    return (
        <React.Fragment>
            {/* Action Buttons Row */}
            <Row className='mt-2'>
                <Col xs={12} className="text-end">
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: '4px',
                        padding: '4px 8px',
                        background: '#fff',
                        borderRadius: '6px',
                        height: '40px'
                    }}>
                        {/* Refresh Button */}
                        <Button
                            id="refreshButton"
                            onClick={handleRefresh}
                            disabled={refreshing}
                            style={{
                                width: '28px',
                                height: '28px',
                                padding: 0,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '4px',
                                background: '#e6f3ff',
                                border: '1px solid #0d6efd',
                                color: '#0d6efd'
                            }}
                        >
                            {refreshing ? (
                                <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                            ) : (
                                <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                            )}
                        </Button>
                        <UncontrolledTooltip placement="bottom" target="refreshButton">
                            Refresh Stats
                        </UncontrolledTooltip>
                        {isAdmin && (
                            <>
                                {/* Clear Stats Button */}
                                <Button
                                    id="clearStatsBtn"
                                    onClick={handleClearStats}
                                    disabled={!hasSelectedStats || isClearing}
                                    style={{
                                        width: '28px',
                                        height: '28px',
                                        padding: 0,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '4px',
                                        background: '#fff7e6',
                                        border: '1px solid #f59e0b',
                                        color: '#f59e0b',
                                        opacity: isClearing ? 0.6 : 1
                                    }}
                                >
                                    {isClearing ? (
                                        <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                    ) : (
                                        <i className="ri-eraser-line" style={{ fontSize: '14px' }}></i>
                                    )}
                                </Button>
                                <UncontrolledTooltip placement="bottom" target="clearStatsBtn">
                                    Clear Selected Stats
                                </UncontrolledTooltip>
                            </>
                        )}
                        {isAdmin && (
                            <>
                                {/* Save Button - Only show when there are changes */}
                                {hasChanges && (
                                    <>
                                        <Button
                                            id="saveBtn"
                                            onClick={handleSave}
                                            disabled={isSaving}
                                            style={{
                                                width: '28px',
                                                height: '28px',
                                                padding: 0,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                borderRadius: '4px',
                                                background: '#e6fff0',
                                                border: '1px solid #10b981',
                                                color: '#10b981'
                                            }}
                                        >
                                            {isSaving ? (
                                                <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                            ) : (
                                                <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                                            )}
                                        </Button>
                                        <UncontrolledTooltip placement="bottom" target="saveBtn">
                                            Save Changes
                                        </UncontrolledTooltip>

                                        {/* Reset Button */}
                                        <Button
                                            id="resetBtn"
                                            onClick={handleCancel}
                                            disabled={isSaving}
                                            style={{
                                                width: '28px',
                                                height: '28px',
                                                padding: 0,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                borderRadius: '4px',
                                                background: '#ffe6e6',
                                                border: '1px solid #ef4444',
                                                color: '#ef4444'
                                            }}
                                        >
                                            <i className="ri-restart-line" style={{ fontSize: '14px' }}></i>
                                        </Button>
                                        <UncontrolledTooltip placement="bottom" target="resetBtn">
                                            Reset Changes
                                        </UncontrolledTooltip>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                </Col>
            </Row>

            {/* GTPV2 Enable Row */}
            <div className="row g-3 mb-4 mt-3" style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <div className="col-md-6" style={{
                    maxWidth: '500px'
                }}>
                    <div style={{
                        padding: '8px 16px',
                        background: '#fff',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        height: '100%',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}>
                        <span style={{
                            fontSize: '14px',
                            color: '#333',
                            fontWeight: '500'
                        }}>
                            GTPV2 Enable
                        </span>
                        {isLoading ? (
                            <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                        ) : (
                            <div className="form-check form-switch d-flex align-items-center" style={{ margin: 0 }}>
                                <Input
                                    type="switch"
                                    className="form-check-input"
                                    checked={gtpv2Config["GTPV2 Enable"] === 1}
                                    onChange={(e) => handleInputChange(e.target.checked)}
                                    disabled={isLoading || isSaving}
                                    style={{
                                        width: '40px',
                                        height: '20px',
                                        cursor: isLoading ? 'not-allowed' : 'pointer',
                                        marginBottom: 0,
                                        marginTop: 0
                                    }}
                                />
                            </div>
                        )}

                    </div>
                </div>
            </div>

            {/* Stats Table Row */}
            <Row className="mt-3">
                <Col xs={12}>
                    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                        <Table bordered hover>
                            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white' }}>
                                <tr>
                                    <th style={{ width: '50px' }} className="text-center">
                                        <Input
                                            type="checkbox"
                                            checked={selectAll}
                                            onChange={handleSelectAll}
                                            disabled={isLoading}
                                            style={{
                                                opacity: isHeaderHovered || hasSelectedStats ? 1 : 0,
                                                transition: 'opacity 0.2s ease'
                                            }}
                                        />
                                    </th>
                                    <th>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px',justifyContent:'center' }}>
                    <span>Statistic Name</span>
                    <button
                        id="stats-filter-btn"
                        style={{
                            background: 'none',
                            border: 'none',
                            padding: '2px',
                            cursor: 'pointer',
                            color: statsFilter ? '#0d6efd' : '#666'
                        }}
                        onClick={() => setIsFilterActive(!isFilterActive)}
                    >
                        <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
                    </button>
                    <UncontrolledPopover
                        placement="right"
                        target="stats-filter-btn"
                        isOpen={isFilterActive}
                        toggle={() => setIsFilterActive(false)}
                        trigger="legacy"
                    >
                        <PopoverBody>
                            <Input
                                type="text"
                                placeholder="Filter statistics..."
                                value={statsFilter}
                                onChange={(e) => setStatsFilter(e.target.value)}
                                autoFocus
                            />
                        </PopoverBody>
                    </UncontrolledPopover>
                </div>
            </th>
            <th style={{textAlign:'center'}}>Value</th>
                                </tr>
                            </thead>
                            <tbody>
                            {filteredStats.map((field, index) => (                                    <tr
                                        key={index}
                                        onMouseEnter={() => setHoveredRow(field)}
                                        onMouseLeave={() => setHoveredRow(null)}
                                    >
                                        <td className="text-center">
                                            {(hoveredRow === field || hasSelectedStats) && (
                                                <Input
                                                    type="checkbox"
                                                    checked={selectedStats[field] || false}
                                                    onChange={() => handleSelectStat(field)}
                                                    disabled={isLoading}
                                                />
                                            )}
                                        </td>
                                        <td>{field}</td>
                                        <td className="text-center">
                                            {isTableLoading ? (
                                                <Spinner
                                                    size="sm"
                                                    style={{
                                                        width: '20px',
                                                        height: '20px'
                                                    }}
                                                />
                                            ) : !hasData ? (
                                                <div style={{
                                                    color: '#6c757d',
                                                    fontSize: '0.875rem'
                                                }}>
                                                    0
                                                </div>
                                            ) : (
                                                gtpv2Stats[field]
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>
                </Col>
            </Row>
        </React.Fragment>
    );
};

export default GTPV2Combined;