import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, InputGroup, Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_HWDPDK_STATS } from '../../../../../helpers/url_helper';
const HWDPDK = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
    const { id: deviceId } = useParams();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await axios.post(GET_HWDPDK_STATS, {
                deviceId: deviceId
            });
            setData(response);
            setLoading(false);
        } catch (err) {
            setError('Error fetching data');
            setLoading(false);
        }
    };

    const handleSearch = (event) => {
        setSearchTerm(event.target.value);
    };

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const getSortedData = (data) => {
        if (!sortConfig.key) return data;

        return [...data].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'ascending' ? 1 : -1;
            }
            return 0;
        });
    };
    const renderTable = (title, data) => {
        const filteredData = Object.entries(data).filter(([key]) =>
            key.toLowerCase().includes(searchTerm.toLowerCase())
        );

        const sortedData = getSortedData(filteredData);

        return (
            <div className="mb-4">
                <h3>{title}</h3>
                <Table striped bordered hover responsive>
                    <tbody>
                        <tr>
                            {sortedData.map(([key, _], index) => (
                                <td key={index}>{key}</td>
                            ))}
                        </tr>
                        <tr>
                            {sortedData.map(([_, value], index) => (
                                <td key={index}>{value}</td>
                            ))}
                        </tr>
                    </tbody>
                </Table>
            </div>
        );
    };

    const renderDpdkPortStat = (data) => {
        return (
            <div className="mb-4">
                {Object.entries(data.Id).map(([id, stats]) => (
                    <div key={id}>
                        <h4>Interface: {id}</h4>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    {Object.keys(stats).map((stat) => (
                                        <th key={stat}>{stat}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    {Object.values(stats).map((value, index) => (
                                        <td key={index}>{value}</td>
                                    ))}
                                </tr>
                            </tbody>
                        </Table>
                    </div>
                ))}
            </div>
        );
    };

    if (loading) return <Spinner animation="border" />;
    if (error) return <div>Error: {error}</div>;
    if (!data) return <div>No data available</div>;

    return (
        <div>
            <InputGroup className="mb-3 mt-2">
                <Form.Control
                    type="text"
                    placeholder="Search by key..."
                    value={searchTerm}
                    onChange={handleSearch}
                />
            </InputGroup>
            {renderTable('Core Rss Stat', data['Core Rss Stat'])}
            {renderDpdkPortStat(data['Dpdk Port Stat'])}
        </div>
    );
};

export default HWDPDK;
