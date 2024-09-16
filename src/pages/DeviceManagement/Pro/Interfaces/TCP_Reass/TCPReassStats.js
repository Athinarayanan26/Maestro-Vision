import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Table, Card, CardBody, Placeholder, Input } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_TCP_REASSEMBLY_STATS, CLEAR_TCP_REASSEMBLY_STATS } from '../../../../../helpers/url_helper';

const TCPReassStats = forwardRef(function TCPReassStats({ searchTerm, counterCleared, setCounterCleared }, ref) {
    const [tcpReassStats, setTcpReassStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sortColumn, setSortColumn] = useState('');
    const [sortDirection, setSortDirection] = useState('asc');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const { id: deviceIpAddress } = useParams();

    useEffect(() => {
        fetchTcpReassStats();
    }, []);

    const fetchTcpReassStats = async () => {
        try {
            setLoading(true);
            const response = await axios.post(GET_TCP_REASSEMBLY_STATS, {
                deviceId: deviceIpAddress
            });
            setTcpReassStats(response || {});
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch TCP Reassembly statistics');
            setLoading(false);
        }
    };

    const handleSort = (column) => {
        if (column === sortColumn) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(column);
            setSortDirection('asc');
        }
    };

    const clearCounter = async () => {
        try {
            const response = await axios.post(CLEAR_TCP_REASSEMBLY_STATS, { deviceId: deviceIpAddress });
            alert(response.message);
            fetchTcpReassStats();
        } catch (err) {
            setError('Failed to clear TCP Reassembly statistics');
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
        <Card>
          <CardBody>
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
          </CardBody>
        </Card>
      );

    if (error) return <div>{error}</div>;

    const filteredStats = Object.entries(tcpReassStats).filter(([key, value]) =>
        key.toLowerCase().includes(searchTerm.toLowerCase()) ||
        value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sortedStats = filteredStats.sort((a, b) => {
        if (sortColumn === 'key') {
            return sortDirection === 'asc' ? a[0].localeCompare(b[0]) : b[0].localeCompare(a[0]);
        }
        const aValue = a[1];
        const bValue = b[1];
        if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
        return 0;
    });

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = sortedStats.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = pageNumber => setCurrentPage(pageNumber);

    return (
        <Card>
            <CardBody>
                <div className="d-flex justify-content-between mb-3">
                    <Input
                        type="select"
                        style={{ width: '100px' }}
                        value={itemsPerPage}
                        onChange={e => setItemsPerPage(Number(e.target.value))}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </Input>
                </div>
                <Table responsive striped hover>
                    <thead>
                        <tr>
                            <th 
                                onClick={() => handleSort('key')} 
                                style={{cursor: 'pointer'}}
                            >
                                {sortColumn === 'key' && (sortDirection === 'asc' ? '▲' : '▼')}
                            </th>
                            <th 
                                onClick={() => handleSort('value')} 
                                style={{cursor: 'pointer'}}
                            >
                                {sortColumn === 'value' && (sortDirection === 'asc' ? '▲' : '▼')}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentItems.map(([key, value]) => (
                            <tr key={key}>
                                <td>{key}</td>
                                <td>{value}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
                <div className="d-flex justify-content-between mt-3">
                    <div>
                        Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, sortedStats.length)} of {sortedStats.length} entries
                    </div>
                    <ul className="pagination">
                        {[...Array(Math.ceil(sortedStats.length / itemsPerPage))].map((_, index) => (
                            <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                                <button onClick={() => paginate(index + 1)} className="page-link">
                                    {index + 1}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </CardBody>
        </Card>
    );
});

export default TCPReassStats;
