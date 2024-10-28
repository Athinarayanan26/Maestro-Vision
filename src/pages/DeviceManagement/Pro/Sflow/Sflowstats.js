import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getSflowStatData } from "../../../../store/AdvancedPacketBroker/action";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  Input,
  Table,
  UncontrolledTooltip,
  Spinner
} from "reactstrap";
import { PRO_GET_SFLOW_STAT_URL } from "../../../../helpers/url_helper";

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

      const response = await axios.post(PRO_GET_SFLOW_STAT_URL, payload);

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
  const firstInterface = Object.values(interfaces)[0] || {};
  const fields = Object.keys(firstInterface);

  return (
    <div>
      <Col lg={12}>
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center">
            <h4 className="card-title mb-0">SFlow Stats</h4>
            <div>
              <Button
                color="danger"
                size="sm"
                onClick={handleClearStats}
                disabled={isClearing || selectedFields.length === 0}
                id="clearStatsBtn"
              >
                {isClearing ? <Spinner size="sm" /> : <i className="ri-delete-bin-line" />}
              </Button>
              <UncontrolledTooltip target="clearStatsBtn">
                Clear Selected Stats
              </UncontrolledTooltip>
            </div>
          </CardHeader>
          <CardBody>
            <div className="table-responsive">
              <Table className="table-striped table-nowrap align-middle mb-0">
                <thead>
                  <tr>
                    <th style={{ textAlign: "center" }}>
                      <Input
                        type="checkbox"
                        onChange={handleSelectAll}
                        checked={selectedFields.length === Object.keys(interfaces).length * fields.length}
                      />
                    </th>
                    <th style={{ textAlign: "center" }}>Interface</th>
                    <th style={{ textAlign: "center" }}>Field</th>
                    <th style={{ textAlign: "center" }}>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(interfaces).map(([interfaceName, interfaceData]) => (
                    Object.entries(interfaceData).map(([fieldName, value], fieldIndex) => (
                      <tr key={`${interfaceName}-${fieldName}`}>
                        {fieldIndex === 0 && (
                          <td rowSpan={Object.keys(interfaceData).length} style={{ textAlign: "center", verticalAlign: "middle" }}>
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
                          </td>
                        )}
                        {fieldIndex === 0 && (
                          <td rowSpan={Object.keys(interfaceData).length} style={{ textAlign: "center", verticalAlign: "middle" }}>
                            {interfaceName}
                          </td>
                        )}
                        <td style={{ textAlign: "center" }}>
                          <div className="d-flex align-items-center justify-content-center">
                            <Input
                              type="checkbox"
                              checked={selectedFields.includes(`${interfaceName}/${fieldName}`)}
                              onChange={() => handleCheckboxChange(interfaceName, fieldName)}
                              className="me-2"
                            />
                            {fieldName}
                          </div>
                        </td>
                        <td style={{ textAlign: "center" }}>{value}</td>
                      </tr>
                    ))
                  ))}
                </tbody>
              </Table>
            </div>
          </CardBody>
        </Card>
      </Col>
    </div>
  );
};

export default Sflow;