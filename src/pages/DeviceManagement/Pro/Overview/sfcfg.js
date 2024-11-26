import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Row, Col, Spinner, Table, Button, UncontrolledTooltip } from 'reactstrap';
import { useParams } from 'react-router-dom';
import NoDataFound from "../NoData";
import { GET_SF_CFG } from "../../../../helpers/url_helper";
import { RiRefreshLine } from "react-icons/ri";
import { systemInfoStyles } from "../CommonStyle";

const Sfcfg = () => {
    document.title = "MV-NMS | Sfcfg";
    const [sfcfgData, setSfcfgData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const deviceIpAddress = useParams().id;

    const fetchSfcfgData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_SF_CFG, {
                deviceId: deviceIpAddress
            });
            setSfcfgData(response);
        } catch (error) {
            console.error("Error fetching sfcfg data:", error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchSfcfgData();
    }, [deviceIpAddress]);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await fetchSfcfgData();
        setIsRefreshing(false);
    };

    if (loading) {
        return (
            <div className="text-center">
                <Spinner color="primary" />
            </div>
        );
    }

    if (!sfcfgData || Object.keys(sfcfgData).length === 0) {
        return <NoDataFound />;
    }

    const keys = Object.keys(sfcfgData).map(key => key.replace('Sfcfg', ''));
    const values = Object.values(sfcfgData);

    const tableData = keys.map((key, index) => ({
        key,
        value: values[index]
    }));

    // Split data into pairs for 2x2 layout
    const rows = [];
    for (let i = 0; i < tableData.length; i += 2) {
        rows.push(tableData.slice(i, i + 2));
    }

    return (
        <>
            <div style={systemInfoStyles.toolbar}>
                <Button
                    id="refreshBtn"
                    style={systemInfoStyles.refreshButton}
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                >
                    {isRefreshing ? (
                        <Spinner style={systemInfoStyles.spinner} />
                    ) : (
                        <RiRefreshLine style={systemInfoStyles.icon} />
                    )}
                </Button>
                <UncontrolledTooltip placement="bottom" target="refreshBtn">
                    Refresh Data
                </UncontrolledTooltip>
            </div>

            <Row>
                <Col>
                    <div className="table-responsive">
                        <Table hover className="mb-0" style={{ backgroundColor: '#fff' }}>
                            <tbody>
                                {rows.map((row, rowIndex) => (
                                    <tr key={rowIndex}>
                                        <td style={{fontWeight: 'bold'}}>{row[0].key}</td>
                                        <td style={{color: '#666', wordBreak: 'break-all'}}>
                                            {typeof row[0].value === 'boolean' ? row[0].value.toString() : row[0].value}
                                        </td>
                                        {row[1] && (
                                            <>
                                                <td style={{fontWeight: 'bold'}}>{row[1].key}</td>
                                                <td style={{color: '#666', wordBreak: 'break-all'}}>
                                                    {typeof row[1].value === 'boolean' ? row[1].value.toString() : row[1].value}
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>
                </Col>
            </Row>
        </>
    );
};

export default Sfcfg;
