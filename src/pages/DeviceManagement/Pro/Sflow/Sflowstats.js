import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getSflowStatData } from "../../../../store/AdvancedPacketBroker/action";
import axios from "axios";
import {
  Col,
  Input,
  Table,
  Row,
  Card,
  CardBody
} from "reactstrap";
import { PRO_UPDATE_SFLOW_STAT_URL } from "../../../../helpers/url_helper";
import Loader from "../../../../Components/Common/Loader";
import NoDataFound from "../NoData";

const Sflowstats = forwardRef((props, ref) => {
  document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | SFLOW Information";

  const dispatch = useDispatch();
  const { id: deviceId } = useParams();
  const [selectedFields, setSelectedFields] = useState([]);
  const [isClearing, setIsClearing] = useState(false);
  const [hoveredInterface, setHoveredInterface] = useState(null);
  const [hoveredRow, setHoveredRow] = useState(null);

  const sflowStat = useSelector(state => state.AdvancedPP_reducer.pro_getsflowstat);
  const isLoading = useSelector(state => state.AdvancedPP_reducer.pro_getsflowstatLoading);

  useEffect(() => {
    dispatch(getSflowStatData(deviceId));
  }, [dispatch, deviceId]);

  const handleCheckboxChange = (interfaceName, fieldName) => {
    const key = `${interfaceName}/${fieldName}`;
    setSelectedFields(prev => {
      if (prev.includes(key)) {
        return prev.filter(f => f !== key);
      }
      return [...prev, key];
    });
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allFields = [];
      Object.entries(sflowStat?.['Interface Id'] || {}).forEach(([interfaceName, fields]) => {
        Object.keys(fields).forEach(fieldName => {
          allFields.push(`${interfaceName}/${fieldName}`);
        });
      });
      setSelectedFields(allFields);
    } else {
      setSelectedFields([]);
    }
  };

  // Expose methods to parent component
  useImperativeHandle(ref, () => ({
    handleClearStats: async () => {
      if (selectedFields.length === 0) {
        throw new Error("No fields selected");
      }

      const payload = {
        deviceId,
        isUpdate: "true",
        ...selectedFields.reduce((acc, field) => ({
          ...acc,
          [field]: 0
        }), {})
      };

      const response = await axios.post(PRO_UPDATE_SFLOW_STAT_URL, payload);
      
      if (response?.statusCode === 200) {
        await dispatch(getSflowStatData(deviceId));
        setSelectedFields([]);
      }
      return response;
    },
    handleRefresh: async () => {
      await dispatch(getSflowStatData(deviceId));
    }
  }));


 
  const interfaces = sflowStat?.['Interface Id'] || {};
  const interfaceEntries = Object.entries(interfaces);
  
  // Group interfaces into sets of three for the grid layout
  const interfaceGroups = [];
  for (let i = 0; i < interfaceEntries.length; i += 3) {
    interfaceGroups.push(interfaceEntries.slice(i, i + 3));
  }

  // Helper function to check if any row in the interface is selected
  const hasSelectedRows = (interfaceName) => {
    return selectedFields.some(field => field.startsWith(`${interfaceName}/`));
  };

  if (isLoading || !sflowStat) return <Loader />;

  if (!sflowStat || !sflowStat['Interface Id'] || interfaceEntries.length === 0) {
  return <NoDataFound />;
}

  return (
    <div className="sflow-stats-container">
      <div 
        className="mb-3 select-all-container"
        style={{ 
          padding: '8px',
          borderRadius: '4px',
          display: 'inline-flex',
          alignItems: 'center',
          cursor: 'pointer'
        }}
      >
        <Input
          type="checkbox"
          onChange={handleSelectAll}
          checked={selectedFields.length === Object.keys(interfaces).length * Object.keys(Object.values(interfaces)[0] || {}).length}
          id="selectAllCheckbox"
          className="me-2"
          
        />
        <label htmlFor="selectAllCheckbox" className="form-check-label">
          Select All
        </label>
      </div>

      {interfaceGroups.map((group, groupIndex) => (
        <Row key={groupIndex} className="mb-4">
          {group.map(([interfaceName, interfaceData]) => (
            <Col md={4} key={interfaceName}>
              <Card>
                <CardBody>
                  <Table bordered hover className="sflow-table">
                    <thead>
                      <tr
                        onMouseEnter={() => setHoveredInterface(interfaceName)}
                        onMouseLeave={() => setHoveredInterface(null)}
                        className="interface-header"
                      >
                        <th style={{width: "50px"}}>
                          {(hoveredInterface === interfaceName || hasSelectedRows(interfaceName)) && (
                            <Input
                              type="checkbox"
                              checked={Object.keys(interfaceData).every(field =>
                                selectedFields.includes(`${interfaceName}/${field}`)
                              )}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedFields(prev => [
                                    ...prev,
                                    ...Object.keys(interfaceData).map(field => `${interfaceName}/${field}`)
                                  ]);
                                } else {
                                  setSelectedFields(prev =>
                                    prev.filter(field => !field.startsWith(`${interfaceName}/`))
                                  );
                                }
                              }}
                            />
                          )}
                        </th>
                        <th colSpan="2" className="text-center">{interfaceName}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(interfaceData).map(([fieldName, value]) => {
                        const rowKey = `${interfaceName}-${fieldName}`;
                        const isSelected = selectedFields.includes(`${interfaceName}/${fieldName}`);
                        return (
                          <tr 
                            key={rowKey}
                            onMouseEnter={() => setHoveredRow(rowKey)}
                            onMouseLeave={() => setHoveredRow(null)}
                            className={isSelected ? 'selected-row' : ''}
                          >
                            <td>
                              {(hoveredRow === rowKey || 
                                isSelected || 
                                hasSelectedRows(interfaceName) || 
                                hoveredInterface === interfaceName) && (
                                <Input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => handleCheckboxChange(interfaceName, fieldName)}
                                />
                              )}
                            </td>
                            <td>{fieldName}</td>
                            <td>{value}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      ))}

     
    </div>
  );
});

Sflowstats.displayName = 'Sflowstats';
export default Sflowstats;