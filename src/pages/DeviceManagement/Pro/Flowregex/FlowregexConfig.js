import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getFlowregexConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { toast } from "react-toastify";
import { Button, Input, Spinner } from "reactstrap";

function FlowregexConfig() {
  document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | FLOWREGEX Information";
  
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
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
      setFormData({
        flowTimeout: flowregexconfigdata.flowTimeout || "",
        cacheMaxNum: flowregexconfigdata.cacheMaxNum || ""
      });
    }
  }, [flowregexconfigdata]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const payload = {
        isUpdate: true,
        deviceId: deviceIpAddress,
        ...formData
      };

      const response = await fetch(process.env.REACT_APP_API_URL + "/advance/flowregex/setconfig", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.statusCode === 200) {
        toast.success(data.message, {
          toastId: "update-flowregex-success",
          pauseOnFocusLoss: false
        });
        dispatch(getFlowregexConfigData(deviceIpAddress));
      } else {
        toast.error(JSON.parse(data.message).errval, {
          toastId: "update-flowregex-error",
          pauseOnFocusLoss: false
        });
      }
    } catch (error) {
      toast.error("Something went wrong", {
        toastId: "update-flowregex-error",
        pauseOnFocusLoss: false
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-3">
      {flowregexconfigdata ? (
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Flow Timeout</label>
            <Input
              type="number"
              name="flowTimeout"
              value={formData.flowTimeout}
              onChange={handleInputChange}
              onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Cache Max Num</label>
            <Input
              type="number" 
              name="cacheMaxNum"
              value={formData.cacheMaxNum}
              onChange={handleInputChange}
              onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
              className="form-control"
              required
            />
          </div>

          <Button 
            color="success"
            type="submit"
            disabled={isSaving}
          >
            {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line" />}
          </Button>
        </form>
      ) : (
        <h2>No Flowregex configuration found.</h2>
      )}
    </div>
  );
}

export default FlowregexConfig;