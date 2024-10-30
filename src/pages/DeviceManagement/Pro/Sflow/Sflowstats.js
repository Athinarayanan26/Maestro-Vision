import React, { useState, useEffect } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getSflowStatData } from "../../../../store/AdvancedPacketBroker/action";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Button,
  Col,
  Input,
  Table,
  UncontrolledTooltip,
  Spinner,
  Row
} from "reactstrap";
import { PRO_UPDATE_SFLOW_STAT_URL } from "../../../../helpers/url_helper";

const Sflow = () => {
  document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | SFLOW Information";

  const dispatch = useDispatch();
  const { id: deviceId } = useParams();
  const [selectedFields, setSelectedFields] = useState([]);
  const [isClearing, setIsClearing] = useState(false);

  const sflowStat = useSelector(state => state.AdvancedPP_reducer.pro_getsflowstat);
  const isLoading = useSelector(state => state.AdvancedPP_reducer.pro_getsflowstatLoading);

  useEffect(() => {
    dispatch(getSflowStatData(deviceId));
  }, [dispatch]);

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

  const handleClearStats = async () => {
    if (selectedFields.length === 0) return;

    setIsClearing(true);
    try {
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
        toast.success("Stats cleared successfully", {
          toastId: "clear-success",
          pauseOnFocusLoss: false
        });
        dispatch(getSflowStatData(deviceId));
        setSelectedFields([]);
      } else {
        toast.error(response?.message || "Failed to clear stats", {
          toastId: "clear-error",
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Failed to clear stats", {
        toastId: "clear-error",
        pauseOnFocusLoss: false
      });
    } finally {
      setIsClearing(false);
    }
  };

  if (isLoading || !sflowStat) return <Loader />;

  const interfaces = sflowStat?.['Interface Id'] || {};
  const interfaceEntries = Object.entries(interfaces);
  const fields = Object.keys(Object.values(interfaces)[0] || {});

  // Group interfaces into pairs
  const interfacePairs = [];
  for (let i = 0; i < interfaceEntries.length; i += 3) {
    interfacePairs.push(interfaceEntries.slice(i, i + 3));
  }

  return (
    <div>
      <div className="d-flex justify-content-end mb-3">
        <Button
          color="danger"
          size="sm"
          onClick={handleClearStats}
          disabled={isClearing || selectedFields.length === 0}
          id="clearStatsBtn"
          className="me-2"
        >
          {isClearing ? <Spinner size="sm" /> : <i className="ri-delete-bin-line" />}
        </Button>
        <UncontrolledTooltip target="clearStatsBtn">
          Clear Selected Stats
        </UncontrolledTooltip>
        <div className="d-flex align-items-center">
          <Input
            type="checkbox"
            onChange={handleSelectAll}
            checked={selectedFields.length === Object.keys(interfaces).length * fields.length}
            id="selectAllCheckbox"
            className="me-2"
          />
          <label htmlFor="selectAllCheckbox" className="mb-0">Select All</label>
        </div>
      </div>

      {interfacePairs.map((pair, pairIndex) => (
        <Row key={pairIndex} className="mb-4">
          {pair.map(([interfaceName, interfaceData]) => (
            <Col md={4} key={interfaceName}>
              <Table bordered hover>
                <thead>
                  <tr>
                  <th style={{width: "50px"}}>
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
                    </th>
                    <th colSpan="3" className="text-center">{interfaceName}</th>
                   
                  </tr>
                 
                </thead>
                <tbody>
                  {Object.entries(interfaceData).map(([fieldName, value]) => (
                    <tr key={`${interfaceName}-${fieldName}`}>
                      <td>
                        <Input
                          type="checkbox"
                          checked={selectedFields.includes(`${interfaceName}/${fieldName}`)}
                          onChange={() => handleCheckboxChange(interfaceName, fieldName)}
                        />
                      </td>
                      <td>{fieldName}</td>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Col>
          ))}
        </Row>
      ))}
    </div>
  );
};

export default Sflow;