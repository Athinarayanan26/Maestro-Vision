import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    Table, 
    Button, 
    Row, 
    Col, 
    Spinner,
    Input,
    UncontrolledPopover,
    PopoverBody,
    UncontrolledTooltip,
    Switch
} from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_GTPV2_CONFIG_DATA, UPDATE_GTPV2_CONFIG_DATA, GET_GTPV2_STATS_DATA, CLEAR_GTPV2_STATS } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NoDataFound from '../../NoData';

const GTPV2Combined = () => {
    const deviceId = useParams().id;
    const [gtpv2Config, setGtpv2Config] = useState({});
    const [gtpv2Stats, setGtpv2Stats] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isClearing, setIsClearing] = useState(false); 
    const [selectedStats, setSelectedStats] = useState({});
    const [selectAll, setSelectAll] = useState(false);
    const [hoveredRow, setHoveredRow] = useState(null);
    const [activeFilter, setActiveFilter] = useState(null);
    const [isHeaderHovered, setIsHeaderHovered] = useState(false);

    const [columnFilters, setColumnFilters] = useState({
        name: '',
        value: ''
    });
    const [refreshing, setRefreshing] = useState(false);
    const [isValueChanged, setIsValueChanged] = useState(false);

    useEffect(() => {
        fetchGtpv2Config();
        fetchGtpv2Stats();

        const interval = setInterval(fetchGtpv2Stats, 10000);
        return () => clearInterval(interval);
    }, []);

    const fetchGtpv2Config = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(GET_GTPV2_CONFIG_DATA, { deviceId });
            setGtpv2Config(response);
        } catch (error) {
            console.error('Error fetching GTPV2 config:', error);
            toast.error('Failed to fetch configuration');
        } finally {
            setIsLoading(false);
        }
    };

    const fetchGtpv2Stats = async () => {
        setRefreshing(true);
        try {
            const response = await axios.post(GET_GTPV2_STATS_DATA, { deviceId });
            setGtpv2Stats(response);
        } catch (error) {
            console.error('Error fetching GTPV2 stats:', error);
            setGtpv2Stats({});
            toast.error('Failed to fetch statistics');
        } finally {
            setRefreshing(false);
        }
    };

    const handleInputChange = (value) => {
        setGtpv2Config(prevConfig => ({
            ...prevConfig,
            "GTPV2 Enable": parseInt(value)
        }));
        setIsValueChanged(true);
    };

    const handleSave = async () => {
        try {
            setIsSaving(true);
            const value = gtpv2Config["GTPV2 Enable"] || 0;
            const response = await axios.post(UPDATE_GTPV2_CONFIG_DATA, {
                deviceId,
                "isUpdate": true,
                "GTPV2 Enable": value
            });

            if (response?.statusCode === 200) {
                toast.success('Update successful', {
                    toastId: 'update-success',
                    pauseOnFocusLoss: false
                });
                setIsValueChanged(false);
                await fetchGtpv2Config();
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Failed to update configuration';
                toast.error(errorMessage, {
                    toastId: 'update-error',
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            console.error('Error saving GTPV2 config:', error);
            toast.error('Failed to update configuration');
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        fetchGtpv2Config();
        setIsValueChanged(false);
    };

    const handleFilterChange = (columnName, value) => {
        setColumnFilters(prev => ({
            ...prev,
            [columnName]: value
        }));
    };

    const renderFilterPopover = (columnName) => (
        <PopoverBody>
            <Input
                type="text"
                placeholder={`Filter ${columnName}...`}
                value={columnFilters[columnName] || ''}
                onChange={(e) => handleFilterChange(columnName, e.target.value)}
                autoFocus
            />
        </PopoverBody>
    );

    const handleClearStats = async () => {
        try {
            setIsClearing(true);
            const statsToClear = Object.keys(selectedStats).filter(key => selectedStats[key]);
            const payload = {
                deviceId,
                "isUpdate": true,
                ...statsToClear.reduce((acc, stat) => ({...acc, [stat]: 0}), {})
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

    const filteredStats = Object.entries(gtpv2Stats)
        .filter(([key, value]) => {
            const nameMatch = columnFilters.name ? 
                key.toLowerCase().includes(columnFilters.name.toLowerCase()) : 
                true;
            const valueMatch = columnFilters.value ? 
                value.toString().toLowerCase().includes(columnFilters.value.toLowerCase()) : 
                true;
            return nameMatch && valueMatch;
        })
        .sort((a, b) => a[0].localeCompare(b[0]));

        if(Object.keys(gtpv2Stats).length === 0){
            return <NoDataFound />
        }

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
                                onClick={fetchGtpv2Stats}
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
                                    <i className="ri-delete-bin-line" style={{ fontSize: '14px' }}></i>
                                )}
                            </Button>
                            <UncontrolledTooltip placement="bottom" target="clearStatsBtn">
                                Clear Selected Stats
                            </UncontrolledTooltip>
                        </div>
                    </Col>
                </Row>
    
                {/* GTPV2 Enable Row */}
             
{/* GTPV2 Enable Row */}
<Row className="mt-3">
    <Col xs={12}>
        <div style={{
            padding: '8px 16px',
            background: '#fff',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
        }}>
        <div className="d-flex align-items-center gap-3">
        <span style={{ fontSize: '14px', color: '#333' }}>GTPV2 Enable</span>
        <div className="d-flex align-items-center">
            <div className="form-check form-switch d-flex align-items-center" style={{ margin: 0 }}>
                <Input
                    type="switch"
                    className="form-check-input"
                    checked={gtpv2Config["GTPV2 Enable"] === 1}
                    onChange={(e) => handleInputChange(e.target.checked ? 1 : 0)}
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
        </div>
</div>
{isValueChanged && (
    <div style={{marginRight:'-8px'}} className="d-flex gap-1">
        <Button 
            id="saveBtn"
            onClick={async () => {
                await handleSave();
                setIsValueChanged(false);
            }}
            disabled={isSaving || isLoading}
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

        <Button 
            id="cancelBtn"
            onClick={() => {
                handleCancel();
                setIsValueChanged(false);
            }}
            disabled={isSaving || isLoading}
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
            <i className="ri-close-line" style={{ fontSize: '14px' }}></i>
        </Button>
        <UncontrolledTooltip placement="bottom" target="cancelBtn">
            Cancel Changes
        </UncontrolledTooltip>
    </div>
)}
        </div>
    </Col>
</Row>
    
                {/* Stats Table Row */}
                <Row className="mt-3">
                    <Col xs={12}>
                        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                        <Table bordered hover>
                            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white' }}>
                            <tr
        onMouseEnter={() => setIsHeaderHovered(true)}
        onMouseLeave={() => setIsHeaderHovered(false)}
    >
        <th style={{width: '50px'}} className="text-center">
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
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                                            <span>Statistic Name</span>
                                            <button
                                                id="filter-name"
                                                style={{
                                                    background: 'transparent',
                                                    border: 'none',
                                                    padding: '2px',
                                                    cursor: 'pointer',
                                                    color: columnFilters.name ? '#0d6efd' : '#666'
                                                }}
                                                onClick={() => setActiveFilter(prev => prev === 'name' ? null : 'name')}
                                            >
                                                <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
                                            </button>
                                            <UncontrolledPopover
                                                placement="right"
                                                target="filter-name"
                                                isOpen={activeFilter === 'name'}
                                                toggle={() => setActiveFilter(prev => prev === 'name' ? null : 'name')}
                                                trigger="legacy"
                                            >
                                                {renderFilterPopover('name')}
                                            </UncontrolledPopover>
                                        </div>
                                    </th>
                                    <th>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                                            <span>Value</span>
                                            <button
                                                id="filter-value"
                                                style={{
                                                    background: 'transparent',
                                                    border: 'none',
                                                    padding: '2px',
                                                    cursor: 'pointer',
                                                    color: columnFilters.value ? '#0d6efd' : '#666'
                                                }}
                                                onClick={() => setActiveFilter(prev => prev === 'value' ? null : 'value')} 
                                            >
                                                <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
                                            </button>
                                            <UncontrolledPopover
                                                placement="right"
                                                target="filter-value"
                                                isOpen={activeFilter === 'value'}
                                                toggle={() => setActiveFilter(prev => prev === 'value' ? null : 'value')}
                                                trigger="legacy"
                                            >
                                                {renderFilterPopover('value')}
                                            </UncontrolledPopover>
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStats.map(([key, value], index) => (
                                    <tr 
                                        key={index}
                                        onMouseEnter={() => setHoveredRow(key)}
                                        onMouseLeave={() => setHoveredRow(null)}
                                    >
                                        <td className="text-center">
                                            {(hoveredRow === key || hasSelectedStats) && (
                                                <Input
                                                    type="checkbox"
                                                    checked={selectedStats[key] || false}
                                                    onChange={() => handleSelectStat(key)}
                                                    disabled={isLoading}
                                                />
                                            )}
                                        </td>
                                        <td>{key}</td>
                                        <td>{value}</td>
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