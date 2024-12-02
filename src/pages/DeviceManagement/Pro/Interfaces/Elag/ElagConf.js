import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Table, Input, FormFeedback, Spinner, Popover, PopoverBody, Button } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { DOMAIN, PORT_8081, PROTOCOL, CREATE_NEW_ELAG_CONFIG , GET_ELAG_CONFIG , CREATE_ELAG_NEW_CONFIG} from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import NoDataFound from '../../NoData';
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';


const Elag = forwardRef(function Elag({  showNewElagForm, setShowNewElagForm }, ref) {
  const { isAdmin } = useDeviceManagement();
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
  const [hoveredRow, setHoveredRow] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [filters, setFilters] = useState({
    elagId: '',
    adminStatus: '',
    interfaces: '',
    loadBalanceWeight: '',
    loadBalanceMode: '',
    isDynamicOrElastic: ''
  });
  const [openPopover, setOpenPopover] = useState('');

  // Add this function to handle filter changes
  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Add this function to toggle popover
  const togglePopover = (field) => {
    setOpenPopover(openPopover === field ? '' : field);
  };

  const initialFormData = {
    elagId: '',
    admin_status: '',
    interfaces: [],
    load_balance_weight: '',
    load_balance_mode: '',
    is_dynamic_or_elastic: ''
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

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openPopover && !event.target.closest('.popover') && !event.target.closest('.btn')) {
        setOpenPopover('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openPopover]);

  const fetchElagInfo = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(GET_ELAG_CONFIG, {
        deviceId: deviceIpAddress
      });
      setElagInfo(response?.interfaceId || {});
      setOriginalElagInfo(response?.interfaceId || {});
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

      const elagData = {
        "Interfaces": elagInfo[elagId]['Interfaces'],
        "Admin Status": elagInfo[elagId]['Admin Status'],
        "Load Balance Mode": elagInfo[elagId]['Load Balance Mode'],
        "Load Balance Weight": elagInfo[elagId]['Load Balance Weight'],
        "Is Dynamic Or Elastic": elagInfo[elagId]['Is Dynamic Or Elastic']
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
          "Load Balance Weight": formData.load_balance_weight,
          "Is Dynamic Or Elastic": formData.is_dynamic_or_elastic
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
      // Revert the data to original state when unchecking
      setElagInfo(prevState => ({
        ...prevState,
        [elagId]: originalElagInfo[elagId]
      }));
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
      // Revert all data to original state when unchecking all
      setElagInfo(originalElagInfo);
      setSelectedRows([]);
      setEditingIds([]);
    }
  };

  const handleBulkEdit = async () => {
    setIsSaving(true);
    try {
      const requestBody = {
        deviceId: deviceIpAddress,
        isUpdate: true,
      };

      if (showNewElagForm && formData.elagId) {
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

        if (Object.keys(errors).length > 0) {
          setFormErrors(errors);
          setIsSaving(false);
          return;
        }

        requestBody.isUpdate = false;
        requestBody[formData.elagId] = {
          "Interfaces": formData.interfaces,
          "Admin Status": formData.admin_status,
          "Load Balance Mode": formData.load_balance_mode,
          "Load Balance Weight": formData.load_balance_weight,
          "Is Dynamic Or Elastic": formData.is_dynamic_or_elastic
        };
      }


      selectedRows.forEach(elagId => {
        const elagData = {
          "Interfaces": elagInfo[elagId]['Interfaces'],
          "Admin Status": elagInfo[elagId]['Admin Status'],
          "Load Balance Mode": elagInfo[elagId]['Load Balance Mode'],
          "Load Balance Weight": elagInfo[elagId]['Load Balance Weight'],
          "Is Dynamic Or Elastic": elagInfo[elagId]['Is Dynamic Or Elastic']
        };

        // Remove fields without value
        Object.keys(elagData).forEach(key => {
          if (!elagData[key]) {
            delete elagData[key];
          }
        });

        requestBody[elagId] = elagData;
      });

      const response = await axios.post(CREATE_ELAG_NEW_CONFIG, requestBody);
      setSelectedRows([]);
      setEditingIds([]);
      setShowNewElagForm(false);
      resetForm();
      fetchElagInfo();
      toast.success(`ELAG configurations updated successfully`, { autoClose: 2000, toastId: 'elagBulkUpdateSuccess', pauseOnFocusLoss: false });
    } catch (error) {
      console.error('Error updating ELAG configurations:', error);
      const errorMessage = JSON.parse(error.response?.data?.message || '{}')?.errval || 'Unknown error';
      toast.error(`ELAG configurations update failed: ${errorMessage}`, { autoClose: 2000, toastId: 'elagBulkUpdateError', pauseOnFocusLoss: false });
    } finally {
      setIsSaving(false);
    }
  };

  const filteredElagInfo = Object.entries(elagInfo).filter(([elagId, info]) => {
    const matchesElagId = elagId.toString().toLowerCase().includes(filters.elagId.toLowerCase());
    const matchesAdminStatus = (info["Admin Status"]?.toString() || '').toLowerCase().includes(filters.adminStatus.toLowerCase());
    const matchesInterfaces = Array.isArray(info.Interfaces) 
      ? info.Interfaces.join(', ').toLowerCase().includes(filters.interfaces.toLowerCase())
      : filters.interfaces === '';
    const matchesWeight = (info["Load Balance Weight"]?.toString() || '').toLowerCase().includes(filters.loadBalanceWeight.toLowerCase());
    const matchesMode = (info["Load Balance Mode"]?.toString() || '').toLowerCase().includes(filters.loadBalanceMode.toLowerCase());
    const matchesDynamicElastic = (info["Is Dynamic Or Elastic"]?.toString() || '').toLowerCase().includes(filters.isDynamicOrElastic.toLowerCase());

    return matchesElagId && matchesAdminStatus && matchesInterfaces && matchesWeight && matchesMode && matchesDynamicElastic;
  });


  const sortedElagInfo = [...filteredElagInfo].sort((a, b) => {
    const aValue = sortColumn === 'elagId' ? parseInt(a[0]) : a[1][sortColumn];
    const bValue = sortColumn === 'elagId' ? parseInt(b[0]) : b[1][sortColumn];
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const handleRefresh = async () => {
    await fetchElagInfo();
  };

  useImperativeHandle(ref, () => ({
    handleRefresh
  }));

  return (
    <React.Fragment>
      <div className="table-responsive">
        <Table bordered striped className="mb-0">
          <thead>
            <tr
              onMouseEnter={() => setHoveredRow('header')}
              onMouseLeave={() => setHoveredRow(null)}
              style={{
                backgroundColor: hoveredRow === 'header' ? 'rgba(0, 0, 0, 0.02)' : 'transparent',
                transition: 'background-color 0.2s ease'
              }}
            >
              {isAdmin && (
              <th style={{
                width: '40px',
                minWidth: '40px',
              }}>
                <Input
                  type="checkbox"
                  checked={selectAll}
                  onChange={handleSelectAll}
                  style={{
                    opacity: hoveredRow === 'header' || selectedRows.length > 0 ? 1 : 0,
                    transition: 'opacity 0.2s ease'
                  }}
                />
              </th>
              )}
              <th style={{ cursor: 'pointer' }}>
                <div className="d-flex align-items-center">
                  <span onClick={() => handleSort('elagId')}>
                    ELAG ID {sortColumn === 'elagId' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </span>
                  <button
                    className="ms-2 btn btn-sm"
                    id="elagIdFilter"
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePopover('elagId');
                    }}
                  >
                    <i className="ri-filter-line"></i>
                  </button>
                </div>
                <Popover
                  isOpen={openPopover === 'elagId'}
                  target="elagIdFilter"
                  toggle={() => togglePopover('elagId')}
                  trigger="legacy"
                >
                  <PopoverBody>
                    <Input
                      type="text"
                      placeholder="Filter ELAG ID"
                      value={filters.elagId}
                      onChange={(e) => handleFilterChange('elagId', e.target.value)}
                    />
                  </PopoverBody>
                </Popover>
              </th>
              <th style={{ cursor: 'pointer' }}>
                <div className="d-flex align-items-center mb-1">
                  <span onClick={() => handleSort('Admin Status')}>
                    Admin Status {sortColumn === 'Admin Status' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </span>
                </div>
              </th>
              <th style={{ cursor: 'pointer' }}>
                <div className="d-flex align-items-center">
                  <span onClick={() => handleSort('Interfaces')}>
                    Interfaces {sortColumn === 'Interfaces' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </span>
                  <button
                    className="ms-2 btn btn-sm"
                    id="interfacesFilter"
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePopover('interfaces');
                    }}
                  >
                    <i className="ri-filter-line"></i>
                  </button>
                </div>
                <Popover
                  isOpen={openPopover === 'interfaces'}
                  target="interfacesFilter"
                  toggle={() => togglePopover('interfaces')}
                  trigger="legacy"
                >
                  <PopoverBody>
                    <Input
                      type="text"
                      placeholder="Filter Interfaces"
                      value={filters.interfaces}
                      onChange={(e) => handleFilterChange('interfaces', e.target.value)}
                    />
                  </PopoverBody>
                </Popover>
              </th>
              <th style={{ cursor: 'pointer' }}>
                <div className="d-flex align-items-center">
                  <span onClick={() => handleSort('Load Balance Weight')}>
                    Load Balance Weight {sortColumn === 'Load Balance Weight' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </span>
                  <button
                    className="ms-2 btn btn-sm"
                    id="weightFilter"
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePopover('loadBalanceWeight');
                    }}
                  >
                    <i className="ri-filter-line"></i>
                  </button>
                </div>
                <Popover
                  isOpen={openPopover === 'loadBalanceWeight'}
                  target="weightFilter"
                  toggle={() => togglePopover('loadBalanceWeight')}
                  trigger="legacy"
                >
                  <PopoverBody>
                    <Input
                      type="text"
                      placeholder="Filter Weight"
                      value={filters.loadBalanceWeight}
                      onChange={(e) => handleFilterChange('loadBalanceWeight', e.target.value)}
                    />
                  </PopoverBody>
                </Popover>
              </th>
              <th style={{ cursor: 'pointer' }}>
                <div className="d-flex align-items-center">
                  <span onClick={() => handleSort('Load Balance Mode')}>
                    Load Balance Mode {sortColumn === 'Load Balance Mode' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </span>
                  <button
                    className="ms-2 btn btn-sm"
                    id="modeFilter"
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePopover('loadBalanceMode');
                    }}
                  >
                    <i className="ri-filter-line"></i>
                  </button>
                </div>
                <Popover
                  isOpen={openPopover === 'loadBalanceMode'}
                  target="modeFilter"
                  toggle={() => togglePopover('loadBalanceMode')}
                  trigger="legacy"
                >
                  <PopoverBody> 
                    <Input
                      type="text"
                      placeholder="Filter Mode"
                      value={filters.loadBalanceMode}
                      onChange={(e) => handleFilterChange('loadBalanceMode', e.target.value)}
                    />
                  </PopoverBody>
                </Popover>
              </th>
              <th style={{ cursor: 'pointer' }}>
                <div className="d-flex align-items-center">
                  <span onClick={() => handleSort('Is Dynamic Or Elastic')}>
                    Is Dynamic Or Elastic {sortColumn === 'Is Dynamic Or Elastic' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </span>
                  <button
                    className="ms-2 btn btn-sm"
                    id="isDynamicFilter"
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePopover('isDynamicOrElastic');
                    }}
                  >
                    <i className="ri-filter-line"></i>
                  </button>
                </div>
                <Popover
                  isOpen={openPopover === 'isDynamicOrElastic'}
                  target="isDynamicFilter"
                  toggle={() => togglePopover('isDynamicOrElastic')}
                  trigger="legacy"
                >
                  <PopoverBody>
                    <Input
                      type="text"
                      placeholder="Filter Dynamic/Elastic"
                      value={filters.isDynamicOrElastic}
                      onChange={(e) => handleFilterChange('isDynamicOrElastic', e.target.value)}
                    />
                  </PopoverBody>
                </Popover>
              </th>
              {isAdmin && (
              <th>
                {(selectedRows.length > 0 || showNewElagForm) && (
                  <Button 
                  id="saveButton"
                  onClick={handleBulkEdit} 
                   
                  style={{
                    width: '28px',
                    height: '28px',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '4px',
                    background: '#e6fff0',
                    border: '1px solid #10b981',
                    color: '#10b981'
                }}
                  disabled={isSaving}
                  >
                    {isSaving ? (
                      <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                    ) : (
                      <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                    )}
                  </Button>
                )}
              </th>
              )}
            </tr>
          </thead>
          <tbody>
            {showNewElagForm && (
              <tr>
                {isAdmin && (
                <td className="align-middle">
                  <Input type="checkbox"
                    checked={true}  // Always checked since it's new

                    style={{ display: 'none' }}
                  />
                </td>
                )}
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
                  <Input
                    type="select"
                    id="is_dynamic_or_elastic"
                    name="is_dynamic_or_elastic"
                    value={formData?.is_dynamic_or_elastic}
                    onChange={handleNewElagInputChange}
                    disabled={isSubmitting}
                  >
                    <option value="">Select Type</option>
                    <option value="dynamic">Dynamic</option>
                    <option value="elastic">Elastic</option>
                  </Input>
                </td>
              </tr>
            )}
            {isLoading ? (
              <tr>
                <td colSpan="7" className="text-center">
                  <Spinner />
                </td>
              </tr>
            ) : sortedElagInfo.length > 0 ? (
              sortedElagInfo.map(([elagId, info]) => (
                <tr key={elagId}
                onMouseEnter={() => setHoveredRow(elagId)}
                onMouseLeave={() => setHoveredRow(null)}
                style={{
                  backgroundColor: hoveredRow === elagId ? 'rgba(0, 0, 0, 0.02)' : 'transparent'
                }}
              >
                {isAdmin && ( 
                <td style={{ width: '40px', minWidth: '40px', position: 'relative' }} className="align-middle">
                  {/* Show checkbox only on hover OR if any row is selected */}
                  {(hoveredRow === elagId || selectedRows.length > 0) && (
                    <Input
                      type="checkbox"
                      checked={selectedRows.includes(elagId)}
                      onChange={() => handleRowSelect(elagId)}
                    />
                  )}
                </td>
                )}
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
                      <option value=""></option>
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
                <td className="align-middle">
                  {editingIds.includes(elagId) ? (
                    <Input
                      type="select"
                      name="Is Dynamic Or Elastic"
                      value={elagInfo[elagId]["Is Dynamic Or Elastic"] || ''}
                      onChange={(e) => handleInputChange(e, elagId)}
                    >
                      <option value="">Select Type</option>
                      <option value="dynamic">Dynamic</option>
                      <option value="elastic">Elastic</option>
                    </Input>
                  ) : (
                    elagInfo[elagId]["Is Dynamic Or Elastic"] || ''
                  )}
                </td>
                {isAdmin && (
                <td className="align-middle">
                 
                  <div className="d-flex">
                    {selectedRows.includes(elagId) ? (
                      // Show only delete button when row is selected
                      <Button
                        
                        size="sm"
                        onClick={() => handleDelete(elagId)}
                        disabled={deletingIds.includes(elagId)}
                        style={{
                          height: '28px',
                          width: '28px',
                          padding: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          borderRadius: '4px',
                          background: '#ffe6e6',
                          border: '1px solid #ef4444',
                          color: '#ef4444',
                          
                        }}
                      >
                        {deletingIds.includes(elagId) ? (
                          <Spinner size="sm" />
                        ) : (
                          <i className="ri-delete-bin-line" style={{ fontSize: '14px' }}></i>
                        )}
                      </Button>
                    ) : null}
                  </div>
                 
                </td>
                 )}
              </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7}>
                  <NoDataFound />
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </React.Fragment>
  );
});


export default Elag;