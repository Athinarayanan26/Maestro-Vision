import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Form, Toast, ToastContainer, Placeholder } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_GTPV2_STATS_DATA, CLEAR_GTPV2_STATS_DATA } from '../../../../../helpers/url_helper';

const GTPV2Stats = ({ searchTerm, onClearStats }) => {
    const deviceId = useParams().id;
    const [gtpv2Stats, setGtpv2Stats] = useState({});
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchGtpv2Stats();
    }, []);

    const fetchGtpv2Stats = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(GET_GTPV2_STATS_DATA, {
                deviceId: deviceId
            });
            setGtpv2Stats(response);
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching GTPV2 stats:', error);
            setToastMessage('Error fetching GTPV2 statistics');
            setShowToast(true);
            setIsLoading(false);
        }
    };

    const handleClearStats = async () => {
        try {
            await axios.post(CLEAR_GTPV2_STATS_DATA, {
                deviceId: deviceId
            });
            setToastMessage('GTPV2 statistics cleared successfully');
            setShowToast(true);
            fetchGtpv2Stats();
            onClearStats(); // Call the parent's clear function
        } catch (error) {
            console.error('Error clearing GTPV2 stats:', error);
            setToastMessage('Error clearing GTPV2 statistics');
            setShowToast(true);
        }
    };

    const filteredStats = Object.entries(gtpv2Stats).filter(([key]) =>
        key.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (isLoading) {
        return (
            <div className='d-flex flex-column'>
                <Placeholder animation="glow">
                    <Placeholder style={{ width: '100%' }} />
                </Placeholder>
            </div>
        );
    }

    return (
        <div>
            <Table bordered hover responsive>
                <thead>
                    <tr>
                        <th>Statistic</th>
                        <th>Value</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredStats.map(([key, value], index) => (
                        <tr key={index}>
                            <td>{key}</td>
                            <td>{value}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <ToastContainer position="top-end">
                <Toast show={showToast} onClose={() => setShowToast(false)} delay={3000} autohide>
                    <Toast.Header>
                        <strong className="me-auto">Notification</strong>
                    </Toast.Header>
                    <Toast.Body>{toastMessage}</Toast.Body>
                </Toast>
            </ToastContainer>
        </div>
    );
};

export default GTPV2Stats;
