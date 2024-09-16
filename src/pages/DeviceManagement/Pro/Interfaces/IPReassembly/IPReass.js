import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Spinner } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_IP_REASSEMBLY_STATS } from '../../../../../helpers/url_helper';
const IPReass = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const deviceId = useParams().id;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.post(GET_IP_REASSEMBLY_STATS, {
                    deviceId: deviceId
                });
                setData(response);
                setLoading(false);
            } catch (err) {
                setError(err);
                setLoading(false);
            }
        };

        fetchData();
    }, [deviceId]);

    if (loading) {
        return <Spinner color="primary" />;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    if (!data || Object.keys(data).length === 0) {
        return <div>No data available</div>;
    }

    const headers = Object.keys(data).map(key => key.replace('Ip Reass ', ''));
    const values = Object.values(data);

    return (
        <Table bordered responsive>
            <thead>
                <tr>
                    {headers.map((header, index) => (
                        <th key={index}>{header}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                <tr>
                    {values.map((value, index) => (
                        <td key={index}>{value}</td>
                    ))}
                </tr>
            </tbody>
        </Table>
    );
};

export default IPReass;
