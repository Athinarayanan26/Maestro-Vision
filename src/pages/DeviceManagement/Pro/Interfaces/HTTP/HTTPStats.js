import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Toast, ToastContainer } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import Loader from '../../../../../Components/Common/Loader';
import { GET_HTTP_STATS_DATA } from '../../../../../helpers/url_helper';
const HTTPStats = () => {
    const deviceId = useParams().id;
    const [httpStats, setHttpStats] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    useEffect(() => {
        fetchHttpStats();
    }, []);

    const fetchHttpStats = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(GET_HTTP_STATS_DATA, {
                deviceId: deviceId
            });
            setHttpStats(response);
        } catch (error) {
            console.error('Error fetching HTTP stats:', error);
            setToastMessage('Error fetching HTTP stats');
            setShowToast(true);
        }
        setIsLoading(false);
    };

    if (isLoading) {
        return <Loader />;
    }

    const sortedKeys = Object.keys(httpStats).sort();

    return (
        <div>
            <Table bordered hover>
                <thead>
                    <tr>
                        {sortedKeys.map((key, index) => (
                            <th key={index}>{key}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        {sortedKeys.map((key, index) => (
                            <td key={index}>{httpStats[key]}</td>
                        ))}
                    </tr>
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

export default HTTPStats;
