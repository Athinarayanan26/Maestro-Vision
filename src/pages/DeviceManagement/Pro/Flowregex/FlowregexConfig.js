import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getFlowregexConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { Input, Row, Col } from "reactstrap";
import NoDataFound from "../NoData";

function FlowregexConfig({ onSaveData }) {
  document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | FLOWREGEX Information";
  
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [formData, setFormData] = useState({
    flowTimeout: "",
    cacheMaxNum: ""
  });
  const [initialData, setInitialData] = useState({
    flowTimeout: "",
    cacheMaxNum: ""
  });

  const flowregexconfigdata = useSelector(
    (state) => state.AdvancedPP_reducer.pro_getflowregexconfig
  );

  useEffect(() => { 
    dispatch(getFlowregexConfigData(deviceIpAddress));
  }, [dispatch, deviceIpAddress]);

  useEffect(() => {
    if (flowregexconfigdata) {
      const newData = {
        flowTimeout: flowregexconfigdata["Flow Timeout"] || "",
        cacheMaxNum: flowregexconfigdata["Cache Max Num"] || ""
      };
      setFormData(newData);
      setInitialData(newData);
    }
  }, [flowregexconfigdata]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    const modifiedFields = {};
    const updatedFormData = {
      ...formData,
      [name]: value
    };

    if (updatedFormData.flowTimeout !== initialData.flowTimeout && updatedFormData.flowTimeout !== "") {
      modifiedFields["Flow Timeout"] = parseInt(updatedFormData.flowTimeout);
    }
    if (updatedFormData.cacheMaxNum !== initialData.cacheMaxNum && updatedFormData.cacheMaxNum !== "") {
      modifiedFields["Cache Max Num"] = parseInt(updatedFormData.cacheMaxNum);
    }

    onSaveData({
      fields: modifiedFields,
      deviceId: deviceIpAddress
    });
  };

  if(flowregexconfigdata && Object.keys(flowregexconfigdata).length === 0) {
    return (  
      <NoDataFound/>
    )
  }

  return (
    <div className="p-4">

        <Row className="align-items-center">
          <Col className="d-flex align-items-center gap-2">
            <label className="form-label mb-0">Flow Timeout (1-60):</label>
            <div style={{ width: '100px' }}>
              <Input
                type="text"
                name="flowTimeout"
                value={formData.flowTimeout}
                onChange={handleInputChange}
                onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                placeholder="default : 5"
              />
            </div>

            <label className="form-label mb-0 ms-3">Cache Max Num (0-50):</label>
            <div style={{ width: '100px' }}>
              <Input
                type="text" 
                name="cacheMaxNum"
                value={formData.cacheMaxNum}
                onChange={handleInputChange}
                onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                placeholder="default : 0"
              />
            </div>
          </Col>
        </Row>

    </div>
  );
}

export default FlowregexConfig;