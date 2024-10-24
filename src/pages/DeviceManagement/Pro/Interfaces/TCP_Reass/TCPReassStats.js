import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Table, Placeholder, Button, Popover, PopoverBody, Spinner, FormGroup, Label, Input } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_TCP_REASSEMBLY_STATS, CLEAR_TCP_REASSEMBLY_STATS } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';

const TCPReassStats = forwardRef(function TCPReassStats({ searchTerm, counterCleared, setCounterCleared, refreshInterval }, ref) {
    const [tcpReassStats, setTcpReassStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id: deviceIpAddress } = useParams();
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        fetchTcpReassStats();
    }, []);

    useEffect(() => {
        let intervalId;
        if (refreshInterval !== null) {
            intervalId = setInterval(() => {
                fetchTcpReassStats();
            }, refreshInterval * 1000);
        }

        return () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
        };
    }, [refreshInterval]);

    const fetchTcpReassStats = async () => {
        try {
            setIsRefreshing(true);
            const response = await axios.post(GET_TCP_REASSEMBLY_STATS, {
                deviceId: deviceIpAddress
            });
            setTcpReassStats(response || {});
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch TCP Reassembly statistics');
            setLoading(false);
        } finally {
            setIsRefreshing(false);
        }
    };

    const clearCounter = async () => {
        try {
            const response = await axios.post(CLEAR_TCP_REASSEMBLY_STATS, { deviceId: deviceIpAddress });
            if (response?.statusCode === 200) {
                toast.success(response.message, { toastId: 'clear-counter-success', pauseOnFocusLoss: false });
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Failed to clear TCP Reassembly statistics';
                toast.error(errorMessage, { toastId: 'clear-counter-error', pauseOnFocusLoss: false });
            }
            fetchTcpReassStats();
        } catch (err) {
            toast.error('Failed to clear TCP Reassembly statistics', { toastId: 'clear-counter-error', pauseOnFocusLoss: false });
        }
    };

    useEffect(() => {
        if (counterCleared) {
            clearCounter();
            setCounterCleared(false);
        }
    }, [counterCleared, setCounterCleared]);

    useImperativeHandle(ref, () => ({
        clearCounter
    }));

    if (loading) 
        return (
        <React.Fragment>
            <Table responsive>
              <thead>
                <tr>
                  <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                  <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                </tr>
              </thead>
              <tbody>
                {[...Array(5)].map((_, index) => (
                  <tr key={index}>
                    <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                  </tr>
                ))}
              </tbody>
            </Table>
        </React.Fragment>
      );

    const filteredStats = Object.entries(tcpReassStats).filter(([key, value]) =>
        key.toLowerCase().includes(searchTerm.toLowerCase()) ||
        value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <React.Fragment>
            <div>
                <div style={{ height: '390px', overflowY: 'auto' }}>
                    <Table bordered>
                        <tbody>
                            {filteredStats.map(([key, value], index) => (
                                <tr key={key}>
                                    <td>{key}</td>
                                    <td>{value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            </div>
        </React.Fragment>
    );
});

export default TCPReassStats;
