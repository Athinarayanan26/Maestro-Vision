import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardBody, Table, Input, FormFeedback, Spinner } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { DOMAIN, PORT_8081, PROTOCOL, CREATE_NEW_ELAG_CONFIG } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import { AiOutlineClear } from "react-icons/ai";

const Elag = ({ searchTerm, showNewElagForm, setShowNewElagForm }) => {
  const [elagInfo, setElagInfo] = useState({});
  const [originalElagInfo, setOriginalElagInfo] = useState({}); // Store original data
  const [editingIds, setEditingIds] = useState([]);
  const [sortColumn, setSortColumn] = useState('elagId');
  const [sortDirection, setSortDirection] = useState('asc');
  const deviceIpAddress = useParams().id;
  const [isLoading, setIsLoading] = useState(true);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [deletingIds, setDeletingIds] = useState([]);
  const [updatingIds, setUpdatingIds] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  const initialFormData = {
    elagId: '',
    admin_status: '',
    interfaces: [],
    load_balance_weight: '',
    load_balance_mode: ''
  };

  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    fetchElagInfo();
  }, [deviceIpAddress]);

  useEffect(() => {
    if (!showNewElagForm) {
      resetForm();
    }
  }, [showNewElagForm]);

  const fetchElagInfo = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/config`, {
        deviceId: deviceIpAddress
      });
      setElagInfo(response?.interfaceId || {});
      setOriginalElagInfo(response?.interfaceId || {}); // Store original data
    } catch (error) {
      console.error('Error fetching ELAG info:', error);
      setElagInfo({});
      setOriginalElagInfo({});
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
        [name]: name === 'interfaces' ? value.split(',').map(item => item.trim()) : value
      }
    }));
  };

  const handleSubmit = async (elagId) => {
    setUpdatingIds(prevIds => [...prevIds, elagId]);
    try {
      const requestBody = {
        deviceId: deviceIpAddress,
        isUpdate: true,
      };
console.log('elagInfo',elagInfo);
      const elagData = {
        "Interfaces": elagInfo[elagId]['Interfaces'],
        "Admin Status": elagInfo[elagId]['Admin Status'],
        "Load Balance Mode": elagInfo[elagId]['Load Balance Mode'],
        "Load Balance Weight": elagInfo[elagId]['Load Balance Weight']
      };

      // Remove fields without value
      Object.keys(elagData).forEach(key => {
        if (!elagData[key]) {
          delete elagData[key];
        }
      });

      requestBody[elagId] = elagData;

      const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/confignew`, requestBody);

      setEditingIds(prevIds => prevIds.filter(id => id !== elagId));
      fetchElagInfo();
      toast.success(`ELAG ${elagId} updated successfully`, { autoClose: 2000, toastId: 'elagUpdateSuccess', pauseOnFocusLoss: false });

    } catch (error) {
      console.error('Error updating ELAG:', error);
      toast.error(`ELAG ${elagId} update failed`, { autoClose: 2000, toastId: 'elagUpdateError', pauseOnFocusLoss: false });
    } finally {
      setUpdatingIds(prevIds => prevIds.filter(id => id !== elagId));
    }
  };

  const handleEdit = (elagId) => {
    setEditingIds(prevIds => [...prevIds, elagId]);
  };

  const handleDelete = async (elagId) => {
    setDeletingIds(prevIds => [...prevIds, elagId]);
    try {
      const response = await axios.delete(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag`, {
        data: {
          deviceId: deviceIpAddress,
          id: elagId
        }
      });

      if (response?.statusCode === 200) {
        toast.success(`ELAG ${elagId} deleted successfully`, { autoClose: 2000, toastId: 'elagDeleteSuccess', pauseOnFocusLoss: false });
      } else {
        const errorMessage = JSON.parse(response?.message)?.errval || 'Deletion failed';
        toast.error(`ELAG ${elagId} deletion failed: ${errorMessage}`, { autoClose: 2000, toastId: 'elagDeleteError', pauseOnFocusLoss: false });
      }
    } catch (error) {
      console.error('Error deleting ELAG:', error);
      toast.error(`ELAG ${elagId} deletion failed`, { autoClose: 2000, toastId: 'elagDeleteError', pauseOnFocusLoss: false });
    } finally {
      fetchElagInfo();
      setDeletingIds(prevIds => prevIds.filter(id => id !== elagId));
    }
  };

  const handleCancel = (elagId) => {
    // Revert data to original state for the specific elagId
    setElagInfo(prevState => ({
      ...prevState,
      [elagId]: originalElagInfo[elagId]
    }));
    setEditingIds(prevIds => prevIds.filter(id => id !== elagId));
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
      [name]: name === 'interfaces' ? value.split(',').map(item => item.trim()) : value
    }));

    validateField(name, value);
    setShowAllErrors(true);
  };

  const validateField = (name, value) => {
    let error = '';
    if (value.trim() === '' && (name === 'elagId' || name === 'admin_status' || name === 'interfaces')) {
      error = `${name} is required`;
    }
    if (name === 'elagId') {
      const elagIdValue = parseInt(value);
      if (isNaN(elagIdValue) || elagIdValue < 0 || elagIdValue > 64) {
        error = 'ELAG ID must be between 0 and 64';
      }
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
      if (formData[key] === '' && (key === 'elagId' || key === 'admin_status' || key === 'interfaces')) {
        errors[key] = `${key} is required`;
      }
    });

    const elagIdValue = parseInt(formData.elagId);
    if (isNaN(elagIdValue) || elagIdValue < 0 || elagIdValue > 64) {
      errors.elagId = 'ELAG ID must be between 0 and 64';
    }

    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const requestBody = {
        deviceId: deviceIpAddress,
        isUpdate: false,
        [formData.elagId]: {
          "Interfaces": formData.interfaces,
          "Admin Status": formData.admin_status,
          "Load Balance Mode": formData.load_balance_mode,
          "Load Balance Weight": formData.load_balance_weight
        }
      };

      const response = await axios.post(CREATE_NEW_ELAG_CONFIG, requestBody);
      setShowNewElagForm(false);
      resetForm();
      fetchElagInfo();
      toast.success(`ELAG ${formData.elagId} created successfully`, { pauseOnFocusLoss: false, toastId: 'elagCreateSuccess', autoClose: 3000 });
    } catch (error) {
      console.error('Error creating new ELAG:', error);
      const errorMessage = JSON.parse(error.response?.data?.message || '{}')?.errval || 'Unknown error';
      toast.error(`ELAG ${formData.elagId} creation failed: ${errorMessage}`, { pauseOnFocusLoss: false, toastId: 'elagCreateError', autoClose: 3000 });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setFormErrors({});
    setIsSubmitted(false);
    setShowAllErrors(false);
  };

  const handleRowSelect = (elagId) => {
    if (selectedRows.includes(elagId)) {
      setSelectedRows(selectedRows.filter(row => row !== elagId));
      setEditingIds(prevIds => prevIds.filter(id => id !== elagId));
    } else {
      setSelectedRows([...selectedRows, elagId]);
      setEditingIds(prevIds => [...prevIds, elagId]);
    }
  };

  const handleSelectAll = (e) => {
    setSelectAll(e.target.checked);
    if (e.target.checked) {
      const allElagIds = Object.keys(elagInfo);
      setSelectedRows(allElagIds);
      setEditingIds(allElagIds);
    } else {
      setSelectedRows([]);
      setEditingIds([]);
    }
  };

  const handleBulkEdit = async () => {
    try {
      const requestBody = {
        deviceId: deviceIpAddress,
        isUpdate: true,
      };

      selectedRows.forEach(elagId => {
        const elagData = {
          "Interfaces": elagInfo[elagId]['Interfaces'],
          "Admin Status": elagInfo[elagId]['Admin Status'],
          "Load Balance Mode": elagInfo[elagId]['Load Balance Mode'],
          "Load Balance Weight": elagInfo[elagId]['Load Balance Weight']
        };

        // Remove fields without value
        Object.keys(elagData).forEach(key => {
          if (!elagData[key]) {
            delete elagData[key];
          }
        });

        requestBody[elagId] = elagData;
      });

      const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/confignew`, requestBody);
      setSelectedRows([]);
      setEditingIds([]);
      fetchElagInfo();
      toast.success(`ELAG configurations updated successfully`, { autoClose: 2000, toastId: 'elagBulkUpdateSuccess', pauseOnFocusLoss: false });
    } catch (error) {
      console.error('Error updating ELAG configurations:', error);
      const errorMessage = JSON.parse(error.response?.data?.message || '{}')?.errval || 'Unknown error';
      toast.error(`ELAG configurations update failed: ${errorMessage}`, { autoClose: 2000, toastId: 'elagBulkUpdateError', pauseOnFocusLoss: false });
    }
  };

  const filteredElagInfo = Object.entries(elagInfo).filter(([elagId, info]) =>
    Object.values(info).some(value =>
      value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    ) || elagId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedElagInfo = [...filteredElagInfo].sort((a, b) => {
    const aValue = sortColumn === 'elagId' ? parseInt(a[0]) : a[1][sortColumn];
    const bValue = sortColumn === 'elagId' ? parseInt(b[0]) : b[1][sortColumn];
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  if (isLoading) {
    return (
      <Card>
        <CardBody>
          <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
            <Spinner color="primary" />
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <React.Fragment>
      <div className="table-responsive">
        <Table bordered striped className="mb-0">
          <thead>
            <tr>
              <th>
                <Input 
                  type="checkbox" 
                  checked={selectAll} 
                  onChange={handleSelectAll} 
                />
              </th>
              <th onClick={() => handleSort('elagId')} style={{ cursor: 'pointer' }}>ELAG ID {sortColumn === 'elagId' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
              <th onClick={() => handleSort('admin_status')} style={{ cursor: 'pointer' }}>Admin Status {sortColumn === 'admin_status' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
              <th onClick={() => handleSort('interfaces')} style={{ cursor: 'pointer' }}>Interfaces {sortColumn === 'interfaces' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
              <th onClick={() => handleSort('load_balance_weight')} style={{ cursor: 'pointer' }}>Load Balance Weight {sortColumn === 'load_balance_weight' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
              <th onClick={() => handleSort('load_balance_mode')} style={{ cursor: 'pointer' }}>Load Balance Mode {sortColumn === 'load_balance_mode' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
              <th>
                {selectedRows.length > 0 && (
                  <button color="primary" onClick={handleBulkEdit} className="mt-3" style={{ border: 'none'  }}>
                    <i className="ri-save-line" style={{ color: 'green' }}></i>
                  </button>
                )}
                </th>
            </tr>
          </thead>
          <tbody>
            {showNewElagForm && (
              <tr>
                <td className="align-middle">
                  <Input type="checkbox"  style={{display:'none'}}/>
                </td>
                <td className="align-middle">
                  <Input
                    type="number"
                    id="elagId"
                    name="elagId"
                    value={formData.elagId}
                    onChange={handleNewElagInputChange}
                    invalid={isSubmitted && !!formErrors.elagId}
                    disabled={isSubmitting}
                    onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                  />
                  <FormFeedback>{formErrors.elagId}</FormFeedback>
                </td >
                <td className="align-middle">
                  <Input
                    type="text"
                    id="admin_status"
                    name="admin_status"
                    value={formData.admin_status}
                    onChange={handleNewElagInputChange}
                    invalid={isSubmitted && !!formErrors.admin_status}
                    disabled={isSubmitting}
                    onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                  />
                  <FormFeedback>{formErrors.admin_status}</FormFeedback>
                </td>
                <td className="align-middle">
                  <Input
                    type="text"
                    id="interfaces"
                    name="interfaces"
                    value={formData.interfaces.join(', ')}
                    onChange={handleNewElagInputChange}
                    invalid={isSubmitted && !!formErrors.interfaces}
                    disabled={isSubmitting}
                  />
                  <FormFeedback>{formErrors.interfaces}</FormFeedback>
                </td>
                <td className="align-middle">
                  <Input
                    type="text"
                    id="load_balance_weight"
                    name="load_balance_weight"
                    value={formData?.load_balance_weight}
                    onChange={handleNewElagInputChange}
                    disabled={isSubmitting}
                    onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                  />
                </td>
                <td className="align-middle">
                  <Input
                    type="select"
                    id="load_balance_mode"
                    name="load_balance_mode"
                    value={formData?.load_balance_mode}
                    onChange={handleNewElagInputChange}
                    disabled={isSubmitting}
                  >
                    <option value="">Select Mode</option>
                    <option value="unoccupied">Unoccupied</option>
                    <option value="round_robin">Round Robin</option>
                    <option value="wrr">WRR</option>
                    <option value="outer_src_dst_ip">Outer Src Dst IP</option>
                    <option value="outer_src_ip">Outer Src IP</option>
                    <option value="outer_dst_ip">Outer Dst IP</option>
                    <option value="inner_src_dst_ip">Inner Src Dst IP</option>
                    <option value="inner_src_ip">Inner Src IP</option>
                    <option value="inner_dst_ip">Inner Dst IP</option>
                  </Input>
                </td>
                <td className="align-middle">
                  <div className="d-flex">
                    <button color="success" onClick={handleNewElagSubmit} size="sm" className="me-2" disabled={isSubmitting} style={{ border: 'none' }}>
                      {isSubmitting ? <Spinner size="sm" /> : <i className="ri-save-line" style={{ color: 'green' }}  ></i>}
                    </button>
                    <button color="warning" onClick={resetForm} size="sm" disabled={isSubmitting} style={{ border: 'none' }}>
                      <AiOutlineClear style={{ color: 'orange' }} />
                    </button>
                  </div>
                </td>
              </tr>
            )}
            {sortedElagInfo.map(([elagId, info]) => (
              <tr key={elagId}>
                <td className="align-middle">
                  <Input type="checkbox" checked={selectedRows.includes(elagId)} onChange={() => handleRowSelect(elagId)} />
                </td>
                <td className="align-middle">{elagId}</td>
                <td className="align-middle">
                  {editingIds.includes(elagId) ? (
                    <Input
                      type="text"
                      name="Admin Status"
                      value={elagInfo[elagId]["Admin Status"] || ''}
                      onChange={(e) => handleInputChange(e, elagId)}
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                    />
                  ) : ( 
                    elagInfo[elagId]["Admin Status"] || ''
                   
                  )}
                </td>
                <td className="align-middle">
                  {editingIds.includes(elagId) ? (
                    <Input
                      type="text"
                      name="Interfaces"
                      value={elagInfo[elagId]?.Interfaces || ''}
                      onChange={(e) => handleInputChange(e, elagId)}
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                    />
                  ) : (
                    Array.isArray(elagInfo[elagId]?.Interfaces) ? elagInfo[elagId]?.Interfaces.join(', ') : ''
                  )}
                </td>
                <td className="align-middle">
                  {editingIds.includes(elagId) ? (
                    <Input
                      type="text"
                      name="Load Balance Weight"
                      value={elagInfo[elagId]["Load Balance Weight"] || ''}
                      onChange={(e) => handleInputChange(e, elagId)}
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                    />
                  ) : (
                    elagInfo[elagId]["Load Balance Weight"] || ''
                  )}
                </td>
                <td className="align-middle">
                  {editingIds.includes(elagId) ? (
                    <Input
                      type="select"
                      name="Load Balance Mode"
                      value={elagInfo[elagId]["Load Balance Mode"] || ''}
                      onChange={(e) => handleInputChange(e, elagId)}
                    >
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
                    elagInfo[elagId]["Load Balance Mode"] || ''
                  )}
                </td>
                <td className="align-middle ">
                  <div className="d-flex">
                    {editingIds.includes(elagId) && !selectedRows.includes(elagId) ? (
                      <>
                        <button color="success" size="sm" onClick={() => handleSubmit(elagId)} className="me-2" disabled={updatingIds.includes(elagId)} style={{ border: 'none', borderRadius: '10%' }}>
                          {updatingIds.includes(elagId) ? <Spinner size="sm" /> : <i className="ri-save-line" style={{ color: 'green' }}></i>}
                        </button>
                        <button color="danger" size="sm" onClick={() => handleCancel(elagId)} disabled={updatingIds.includes(elagId)} style={{ border: 'none' }}>
                          <i className="ri-close-line" style={{ color: 'red' }}></i>
                        </button>
                      </>
                    ) : !selectedRows.includes(elagId) ? (
                      <>
                        <button color="primary" size="sm" onClick={() => handleEdit(elagId)} className="me-2" style={{ border: 'none' }}>
                          {updatingIds.includes(elagId) ? <Spinner size="sm" /> : <i className="ri-edit-line" style={{ color: 'blue' }}></i>}
                        </button>
                        <button color="danger" size="sm" onClick={() => handleDelete(elagId)} disabled={deletingIds.includes(elagId)} style={{ border: 'none' }}>
                          {deletingIds.includes(elagId) ? <Spinner size="sm" /> : <i className="ri-delete-bin-line" style={{ color: 'red' }}></i>}
                        </button>
                      </>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </React.Fragment>
  );
};

export default Elag;
