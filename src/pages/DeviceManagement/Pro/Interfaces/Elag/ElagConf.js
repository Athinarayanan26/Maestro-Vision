import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Table, Input, FormFeedback, Spinner, Popover, PopoverBody, Button } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { DOMAIN, PORT_8081, PROTOCOL , GET_ELAG_CONFIG , CREATE_ELAG_NEW_CONFIG} from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import NoDataFound from '../../NoData';
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';
import { useDispatch, useSelector } from "react-redux";
import { MultiSelect } from "react-multi-select-component";
import { getSflowConfigData } from "../../../../../store/AdvancedPacketBroker/action";

const Elag = forwardRef(function Elag({  showNewElagForm, setShowNewElagForm }, ref) {
  const dispatch = useDispatch();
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
  const { pro_getsflowconfig } = useSelector((state) => ({
    pro_getsflowconfig: state?.AdvancedPP_reducer?.pro_getsflowconfig,
  }));

  const transformInputToOutput = (inputData) => {
    return Object.keys(inputData !== undefined ? inputData : {}).map((key) => ({
      value: key,
      label: key,
    }));
  };
  const options = transformInputToOutput(pro_getsflowconfig["Interface Id"]);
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
    dispatch(getSflowConfigData( deviceIpAddress ));
  }, [deviceIpAddress, dispatch]);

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

  const handleInputChange = (eOrSelected, elagId) => {
    if (Array.isArray(eOrSelected)) {
      // It's from MultiSelect
      setElagInfo(prevState => ({
        ...prevState,
        [elagId]: {
          ...prevState[elagId],
          Interfaces: eOrSelected.map(opt => opt.value),
        },
      }));
    } else {
      // It's a DOM event (Input change)
      const { name, value } = eOrSelected.target;
      setElagInfo(prevState => ({
        ...prevState,
        [elagId]: {
          ...prevState[elagId],
          [name]: value,
        },
      }));
    }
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
        const errorMessage = response?.message || 'Unknown error';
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

  // MODIFIED: This function has been updated to only send filled data to payload
  const handleBulkEdit = async () => {
    setIsSaving(true);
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
      
      // Create object for new ELAG but only include non-empty fields
      const newElagData = {};
      
      // Add required fields
      if (Array.isArray(formData.interfaces) && formData.interfaces.length > 0) {
        newElagData["Interfaces"] = formData.interfaces.map(item => 
          typeof item === 'object' && item !== null ? item.value : item
        );
      }
      
      if (formData.admin_status && formData.admin_status.trim() !== '') {
        newElagData["Admin Status"] = formData.admin_status;
      }
      
      // Add optional fields only if they have values
      if (formData.load_balance_mode && formData.load_balance_mode.trim() !== '') {
        newElagData["Load Balance Mode"] = formData.load_balance_mode;
      }
      
      if (formData.load_balance_weight && formData.load_balance_weight.trim() !== '') {
        newElagData["Load Balance Weight"] = formData.load_balance_weight;
      }
      
      if (formData.is_dynamic_or_elastic && formData.is_dynamic_or_elastic.trim() !== '') {
        newElagData["Is Dynamic Or Elastic"] = formData.is_dynamic_or_elastic;
      }
      
      requestBody[formData.elagId] = newElagData;
    }

    // Handle editing existing ELAGs
    selectedRows.forEach(elagId => {
      const elagData = {};
      
      // Add Interfaces if they exist
      if (elagInfo[elagId]['Interfaces'] && 
          (Array.isArray(elagInfo[elagId]['Interfaces']) && elagInfo[elagId]['Interfaces'].length > 0)) {
        elagData["Interfaces"] = elagInfo[elagId]['Interfaces'].map(item =>
          typeof item === 'object' && item !== null ? item.value : item
        );
      }
      
      // Add Admin Status if it exists and is not empty
      if (elagInfo[elagId]['Admin Status'] && elagInfo[elagId]['Admin Status'].trim() !== '') {
        elagData["Admin Status"] = elagInfo[elagId]['Admin Status'];
      }
      
      // Add optional fields only if they have values
      if (elagInfo[elagId]['Load Balance Mode'] && elagInfo[elagId]['Load Balance Mode'].trim() !== '') {
        elagData["Load Balance Mode"] = elagInfo[elagId]['Load Balance Mode'];
      }
      
      if (elagInfo[elagId]['Load Balance Weight'] && elagInfo[elagId]['Load Balance Weight'].trim() !== '') {
        elagData["Load Balance Weight"] = elagInfo[elagId]['Load Balance Weight'];
      }
      
      if (elagInfo[elagId]['Is Dynamic Or Elastic'] && elagInfo[elagId]['Is Dynamic Or Elastic'].trim() !== '') {
        elagData["Is Dynamic Or Elastic"] = elagInfo[elagId]['Is Dynamic Or Elastic'];
      }
      
      // Only add the ELAG to the request if it has at least one property
      if (Object.keys(elagData).length > 0) {
        requestBody[elagId] = elagData;
      }
    });

    try {
      const response = await axios.post(CREATE_ELAG_NEW_CONFIG, requestBody);
      
      if (response?.statusCode === 200) {
        toast.success(`ELAG configurations updated successfully`, { autoClose: 2000, toastId: 'elagBulkUpdateSuccess', pauseOnFocusLoss: false });
      } else {
        const errorMessage = response?.message || 'Unknown error';
        toast.error(`ELAG configurations update failed: ${errorMessage}`, { autoClose: 2000, toastId: 'elagBulkUpdateError', pauseOnFocusLoss: false });
      }

      setSelectedRows([]);
      setEditingIds([]);
      setShowNewElagForm(false);
      resetForm();
      fetchElagInfo();
      
    } catch (error) {
      console.error('Error updating ELAG configurations:', error);
      const errorMessage = error.response?.data?.message || 'Unknown error';
      toast.error(`ELAG configurations update failed: ${errorMessage}`, { autoClose: 2000, toastId: 'elagBulkUpdateError', pauseOnFocusLoss: false });
      fetchElagInfo();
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
      <div>
        <Table bordered striped className="mb-13">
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
                    ELAG ID <span style={{ color: 'red' }}>&nbsp;*</span> {sortColumn === 'elagId' && (sortDirection === 'asc' ? '▲' : '▼')}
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
                    Admin Status <span style={{ color: 'red' }}>&nbsp;*</span> {sortColumn === 'Admin Status' && (sortDirection === 'asc' ? '▲' : '▼')}
                  </span>
                </div>
              </th>
              <th style={{ cursor: 'pointer' }}>
                <div className="d-flex align-items-center">
                  <span onClick={() => handleSort('Interfaces')}>
                    Interfaces <span style={{ color: 'red' }}>&nbsp;*</span> {sortColumn === 'Interfaces' && (sortDirection === 'asc' ? '▲' : '▼')}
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
                    Load Balance Weight  {sortColumn === 'Load Balance Weight' && (sortDirection === 'asc' ? '▲' : '▼')}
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
                    Load Balance Mode  {sortColumn === 'Load Balance Mode' && (sortDirection === 'asc' ? '▲' : '▼')}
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
                <MultiSelect
                  options={options.sort((a, b) =>
                    a.value.localeCompare(b.value, undefined, { numeric: true })
                  )}
                  value={formData.interfaces}
                  onChange={(selected) =>
                    setFormData({ ...formData, interfaces: selected })
                  }
                  labelledBy="Select Interfaces"
                  isDisabled={isSubmitting}
                />
                {isSubmitted && formErrors.interfaces && (
                  <div className="invalid-feedback d-block">{formErrors.interfaces}</div>
                )}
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
                    <MultiSelect
                      options={options.sort((a, b) =>
                        a.value.localeCompare(b.value, undefined, { numeric: true })
                      )}
                      value={
                        (elagInfo[elagId]?.Interfaces || []).map(item =>
                          options.find(opt => opt.value === item) || { label: item, value: item }
                        )
                      }
                      onChange={(selected) =>
                        handleInputChange(selected, elagId)
                      }
                      labelledBy="Select Interfaces"
                      isDisabled={isSubmitting}
                    />
                     ) : (
                        // fallback content for non-editing view
                        elagInfo[elagId]?.Interfaces?.join(', ')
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