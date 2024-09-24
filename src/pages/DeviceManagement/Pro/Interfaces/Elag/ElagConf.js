import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardBody, Table, Button, Form, FormGroup, Input, Row, Col, Placeholder, Badge, FormFeedback } from 'reactstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { DOMAIN, PORT_8081, PROTOCOL, CREATE_NEW_ELAG_CONFIG } from '../../../../../helpers/url_helper';
import { toast, ToastContainer } from 'react-toastify';

const Elag = ({ searchTerm, showNewElagForm, setShowNewElagForm }) => {
  const [elagInfo, setElagInfo] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [sortColumn, setSortColumn] = useState('elagId');
  const [sortDirection, setSortDirection] = useState('asc');
  const navigate = useNavigate();
  const deviceIpAddress = useParams().id;
  const deviceOsVersion = useParams().osVersion;
  const [deviceInfo, setDeviceInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAllErrors, setShowAllErrors] = useState(false);

  const initialFormData = {
    elagId: '',
    'Admin Status': '',
    Interfaces: [],
    'Load Balance Weight': '',
    'Load Balance Mode': ''
  };

  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    fetchElagInfo();
  }, [deviceIpAddress]);

  const fetchElagInfo = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/config`, {
        deviceId: deviceIpAddress
      });
      setElagInfo(response.interfaceId || {});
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
        [name]: name === 'Interfaces' ? value.split(',').map(item => item.trim()) : value
      }
    }));
  };

  const handleSubmit = async (elagId) => {
    try {
      const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/update`, {
        deviceId: deviceIpAddress,
        isUpdate: true,
        elagId: elagId,
        ...elagInfo[elagId]
      });
      setEditingId(null);
      fetchElagInfo();
      toast.success('ELAG updated successfully');
    } catch (error) {
      console.error('Error updating ELAG:', error);
      toast.error('Failed to update ELAG');
    }
  };

  const handleEdit = (elagId) => {
    setEditingId(elagId);
  };

  const handleDelete = async (elagId) => {
    try {
      const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/delete`, {
        deviceId: deviceIpAddress,
        elagId: elagId
      });
      fetchElagInfo();
      toast.success('ELAG deleted successfully');
    } catch (error) {
      console.error('Error deleting ELAG:', error);
      toast.error('Failed to delete ELAG');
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
      [name]: name === 'Interfaces' ? value.split(',').map(item => item.trim()) : value
    }));
    
    validateField(name, value);
    setShowAllErrors(true);
  };

  const validateField = (name, value) => {
    let error = '';
    if (value.trim() === '') {
      error = `${name} is required`;
    }
    setFormErrors(prevErrors => ({
      ...prevErrors,
      [name]: error
    }));
  };

  const handleNewElagSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setShowAllErrors(true);

    const errors = {};
    Object.keys(formData).forEach(key => {
      if (formData[key] === '' || (Array.isArray(formData[key]) && formData[key].length === 0)) {
        errors[key] = `${key} is required`;
      }
    });

    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    try {
      const requestBody = {
        deviceId: deviceIpAddress,
        [formData.elagId]: {
          Interfaces: formData.Interfaces,
          'Admin Status': parseInt(formData['Admin Status']),
          'Load Balance Mode': formData['Load Balance Mode'],
          'Load Balance Weight': formData['Load Balance Weight']
        }
      };
      const response = await axios.post(CREATE_NEW_ELAG_CONFIG, requestBody);
      setShowNewElagForm(false);
      console.log('response',response);
      resetForm();
      fetchElagInfo();
      toast.success('New ELAG created successfully');
    } catch (error) {
      console.error('Error creating new ELAG:', error);
      toast.error('Failed to create new ELAG');
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setFormErrors({});
    setIsSubmitted(false);
    setShowAllErrors(false);
  };

  const handleCancelNewElag = () => {
    setShowNewElagForm(false);
    resetForm();
  };

  const filteredElagInfo = Object.entries(elagInfo).filter(([elagId, info]) => 
    Object.values(info).some(value => 
      value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    ) || elagId.toLowerCase().includes(searchTerm.toLowerCase())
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
      <ToastContainer/>
      <CardBody>
        {showNewElagForm && (
          <Form onSubmit={handleNewElagSubmit} className="mb-4">
            <Row>
              <Col md={2}>
                <FormGroup>
                  <Input type="text" name="elagId" value={formData.elagId} onChange={handleNewElagInputChange} placeholder="ELAG ID" required invalid={showAllErrors && !!formErrors.elagId} />
                  <FormFeedback>{formErrors.elagId}</FormFeedback>
                </FormGroup>
              </Col>
              <Col md={2}>
                <FormGroup>
                  <Input type="text" name="Admin Status" value={formData['Admin Status']} onChange={handleNewElagInputChange} placeholder="Admin Status" required invalid={showAllErrors && !!formErrors['Admin Status']} />
                  <FormFeedback>{formErrors['Admin Status']}</FormFeedback>
                </FormGroup>
              </Col>
              <Col md={2}>
                <FormGroup>
                  <Input type="text" name="Interfaces" value={formData.Interfaces.join(', ')} onChange={handleNewElagInputChange} placeholder="Interfaces (comma-separated)" required invalid={showAllErrors && !!formErrors.Interfaces} />
                  <FormFeedback>{formErrors.Interfaces}</FormFeedback>
                </FormGroup>
              </Col>
              <Col md={2}>
                <FormGroup>
                  <Input type="text" name="Load Balance Weight" value={formData['Load Balance Weight']} onChange={handleNewElagInputChange} placeholder="Load Balance Weight" invalid={showAllErrors && !!formErrors['Load Balance Weight']} />
                  <FormFeedback>{formErrors['Load Balance Weight']}</FormFeedback>
                </FormGroup>
              </Col>
              <Col md={2}>
                <FormGroup>
                  <Input type="select" name="Load Balance Mode" value={formData['Load Balance Mode']} onChange={handleNewElagInputChange} invalid={showAllErrors && !!formErrors['Load Balance Mode']}>
                    <option value="">Select Load Balance Mode</option>
                    <option value="unoccupied">Unoccupied</option>
                    <option value="round_robin">Round Robin</option>
                    <option value="wrr">WRR</option>
                    <option value="outer_src_dst_ip">Outer Source Destination IP</option>
                    <option value="outer_src_ip">Outer Source IP</option>
                    <option value="outer_dst_ip">Outer Destination IP</option>
                    <option value="inner_src_dst_ip">Inner Source Destination IP</option>
                    <option value="inner_src_ip">Inner Source IP</option>
                    <option value="inner_dst_ip">Inner Destination IP</option>
                  </Input>
                  <FormFeedback>{formErrors['Load Balance Mode']}</FormFeedback>
                </FormGroup>
              </Col>
              <Col md={2}>
                <Button color="success"  type="submit" className="mr-2"><i className="ri-save-line"></i></Button>
                <Button color="secondary"  type="button" onClick={resetForm} className="mr-2"><i className="ri-refresh-line"></i></Button>
                <Button color="danger"  type="button" onClick={handleCancelNewElag}><i className="ri-close-line"></i></Button>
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
                    <Input type="text" name="Admin Status" value={info['Admin Status']} onChange={(e) => handleInputChange(e, elagId)} required />
                  ) : (
                    <Badge className='rounded-pill badge-border' color={"success"}>
                      {info["Admin Status"] }
                    </Badge>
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
                      <option value="unoccupied">Unoccupied</option>
                      <option value="round_robin">Round Robin</option>
                      <option value="wrr">WRR</option>
                      <option value="outer_src_dst_ip">Outer Source Destination IP</option>
                      <option value="outer_src_ip">Outer Source IP</option>
                      <option value="outer_dst_ip">Outer Destination IP</option>
                      <option value="inner_src_dst_ip">Inner Source Destination IP</option>
                      <option value="inner_src_ip">Inner Source IP</option>
                      <option value="inner_dst_ip">Inner Destination IP</option>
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
