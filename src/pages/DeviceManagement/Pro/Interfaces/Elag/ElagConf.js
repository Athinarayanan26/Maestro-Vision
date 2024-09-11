import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardBody, Table, Button, Form, FormGroup, Input, Row, Col, Placeholder } from 'reactstrap';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { DOMAIN, PORT_8081, PROTOCOL } from '../../../../../helpers/url_helper';

const Elag = ({ searchTerm, showNewElagForm, setShowNewElagForm }) => {
  const [elagInfo, setElagInfo] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [sortColumn, setSortColumn] = useState('elagId');
  const [sortDirection, setSortDirection] = useState('asc');
  const navigate = useNavigate();
  const { id: deviceIpAddress, osVersion: deviceOsVersion } = useParams();
  const [deviceInfo, setDeviceInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [formData, setFormData] = useState({
    elagId: '',
    adminStatus: '1',
    interfaces: '',
    loadBalanceWeight: '',
    loadBalanceMode: 'wrr'
  });

  useEffect(() => {
    fetchElagInfo();
  }, [deviceIpAddress]);

  const fetchElagInfo = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/config`, {
        deviceId: deviceIpAddress
      });
      const { Id } = response;
      setElagInfo(Id || {});
    } catch (error) {
      console.error('Error fetching ELAG info:', error);
      setElagInfo({});
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e, elagId) => {
    const { name, value } = e.target;
    setElagInfo(prevState => ({
      ...prevState,
      [elagId]: {
        ...prevState[elagId],
        [name]: value
      }
    }));
  };

  const handleSubmit = async (elagId) => {
    try {
      await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/update`, {
        deviceId: deviceIpAddress,
        elagId: elagId,
        ...elagInfo[elagId]
      });
      setEditingId(null);
      fetchElagInfo();
    } catch (error) {
      console.error('Error updating ELAG:', error);
    }
  };

  const handleEdit = (elagId) => {
    setEditingId(elagId);
  };

  const handleDelete = async (elagId) => {
    try {
      await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/delete`, {
        deviceId: deviceIpAddress,
        elagId: elagId
      });
      fetchElagInfo();
    } catch (error) {
      console.error('Error deleting ELAG:', error);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    fetchElagInfo();
  };


  const handleSort = (column) => {
    if (column === sortColumn) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const handleNewElagInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleNewElagSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/create`, {
        deviceId: deviceIpAddress,
        ...formData
      });
      setShowNewElagForm(false);
      setFormData({
        elagId: '',
        adminStatus: '1',
        interfaces: '',
        loadBalanceWeight: '',
        loadBalanceMode: 'wrr'
      });
      fetchElagInfo();
    } catch (error) {
      console.error('Error creating new ELAG:', error);
    }
  };

  const filteredElagInfo = Object.entries(elagInfo).filter(([elagId, info]) => 
    elagId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (info["Interfaces"] && info["Interfaces"].join(', ').toLowerCase().includes(searchTerm.toLowerCase())) ||
    (info["Load Balance Weight"] && info["Load Balance Weight"].toLowerCase().includes(searchTerm.toLowerCase())) ||
    (info["Load Balance Mode"] && info["Load Balance Mode"].toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const sortedElagInfo = [...filteredElagInfo].sort((a, b) => {
    const aValue = sortColumn === 'elagId' ? a[0] : a[1][sortColumn];
    const bValue = sortColumn === 'elagId' ? b[0] : b[1][sortColumn];
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  if (isLoading) {
    return (
      <Card>
        <CardBody>
          <Table responsive>
            <thead>
              <tr>
                <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
              </tr>
            </thead>
            <tbody>
              {[...Array(3)].map((_, index) => (
                <tr key={index}>
                  <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                  <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                  <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                  <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                  <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                </tr>
              ))}
            </tbody>
          </Table>
        </CardBody>
      </Card>
    );
  }

  if (Object.keys(elagInfo).length === 0 && !showNewElagForm) {
    return (
      <Card>
        <CardBody>
          <p>No ELAG information available.</p>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card>
      <CardBody>
        {showNewElagForm && (
          <Form onSubmit={handleNewElagSubmit} className="mb-4">
            <Row>
              <Col md={2}>
                <FormGroup>
                  <Input type="text" name="elagId" value={formData.elagId} onChange={handleNewElagInputChange} placeholder="ELAG ID" required />
                </FormGroup>
              </Col>
              <Col md={2}>
                <FormGroup>
                  <Input type="select" name="adminStatus" value={formData.adminStatus} onChange={handleNewElagInputChange}>
                    <option value="1">Enabled</option>
                    <option value="0">Disabled</option>
                  </Input>
                </FormGroup>
              </Col>
              <Col md={3}>
                <FormGroup>
                  <Input type="text" name="interfaces" value={formData.interfaces} onChange={handleNewElagInputChange} placeholder="Interfaces (comma-separated)" />
                </FormGroup>
              </Col>
              <Col md={2}>
                <FormGroup>
                  <Input type="text" name="loadBalanceWeight" value={formData.loadBalanceWeight} onChange={handleNewElagInputChange} placeholder="Load Balance Weight" />
                </FormGroup>
              </Col>
              <Col md={2}>
                <FormGroup>
                  <Input type="select" name="loadBalanceMode" value={formData.loadBalanceMode} onChange={handleNewElagInputChange}>
                    <option value="wrr">WRR</option>
                    <option value="outer_src_ip">Outer Source IP</option>
                  </Input>
                </FormGroup>
              </Col>
              <Col md={1}>
                <Button color="success" type="submit"><i className="ri-save-line"></i></Button>
              </Col>
            </Row>
          </Form>
        )}
        <Table responsive striped>
          <thead>
            <tr>
              <th onClick={() => handleSort('elagId')} style={{cursor: 'pointer'}}>ELAG ID {sortColumn === 'elagId' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
              <th onClick={() => handleSort('Admin Status')} style={{cursor: 'pointer'}}>Admin Status {sortColumn === 'Admin Status' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
              <th onClick={() => handleSort('Interfaces')} style={{cursor: 'pointer'}}>Interfaces {sortColumn === 'Interfaces' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
              <th onClick={() => handleSort('Load Balance Weight')} style={{cursor: 'pointer'}}>Load Balance Weight {sortColumn === 'Load Balance Weight' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
              <th onClick={() => handleSort('Load Balance Mode')} style={{cursor: 'pointer'}}>Load Balance Mode {sortColumn === 'Load Balance Mode' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sortedElagInfo.map(([elagId, info]) => (
              <tr key={elagId}>
                <td className="align-middle">{elagId}</td>
                <td className="align-middle">
                  {editingId === elagId ? (
                    <Input type="select" name="Admin Status" value={info["Admin Status"]} onChange={(e) => handleInputChange(e, elagId)}>
                      <option value="1">Enabled</option>
                      <option value="0">Disabled</option>
                    </Input>
                  ) : (
                    info["Admin Status"] === "1" ? "Enabled" : "Disabled"
                  )}
                </td>
                <td className="align-middle">
                  {editingId === elagId ? (
                    <Input type="text" name="Interfaces" value={info["Interfaces"].join(', ')} onChange={(e) => handleInputChange(e, elagId)} />
                  ) : (
                    info["Interfaces"] ? info["Interfaces"].join(', ') : ''
                  )}
                </td>
                <td className="align-middle">
                  {editingId === elagId ? (
                    <Input type="text" name="Load Balance Weight" value={info["Load Balance Weight"]} onChange={(e) => handleInputChange(e, elagId)} />
                  ) : (
                    info["Load Balance Weight"] || ''
                  )}
                </td>
                <td className="align-middle">
                  {editingId === elagId ? (
                    <Input type="select" name="Load Balance Mode" value={info["Load Balance Mode"]} onChange={(e) => handleInputChange(e, elagId)}>
                      <option value="wrr">WRR</option>
                      <option value="outer_src_ip">Outer Source IP</option>
                    </Input>
                  ) : (
                    info["Load Balance Mode"] || ''
                  )}
                </td>
                <td className="align-middle">
                  {editingId === elagId ? (
                    <>
                      <Button color="success" size="sm" onClick={() => handleSubmit(elagId)} className="mr-2"><i className="ri-save-line"></i></Button>
                      <Button color="danger" size="sm" onClick={handleCancel}><i className="ri-close-line"></i></Button>
                    </>
                  ) : (
                    <>
                      <Button color="info" size="sm" onClick={() => handleEdit(elagId)} className="mr-2"><i className="ri-edit-line"></i></Button>
                      <Button color="danger" size="sm" onClick={() => handleDelete(elagId)}><i className="ri-delete-bin-line"></i></Button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </CardBody>
    </Card>
  );
};

export default Elag;
