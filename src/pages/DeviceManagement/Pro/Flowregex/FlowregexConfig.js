import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getFlowregexConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { toast } from "react-toastify";
import { Button, Input, Spinner, FormFeedback } from "reactstrap";
import { UPDATE_FLOWREGEX_CONFIG_DATA } from "../../../../helpers/url_helper";

function FlowregexConfig() {
  document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | FLOWREGEX Information";
  
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    flowTimeout: "",
    cacheMaxNum: ""
  });
  const [initialData, setInitialData] = useState({
    flowTimeout: "",
    cacheMaxNum: ""
  });
  const [validationErrors, setValidationErrors] = useState({});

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

  const validateField = (key, value) => {
    const rules = {
      flowTimeout: { min: 1, max: 60, defaultValue: 5 },
      cacheMaxNum: { min: 0, max: 50, defaultValue: 0 }
    };
    const rule = rules[key];
    if (!rule) return true;

    const numValue = parseInt(value);
    return !isNaN(numValue) && numValue >= rule.min && numValue <= rule.max;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    setValidationErrors(prev => ({
      ...prev,
      [name]: !validateField(name, value)
    }));
  };

  const getModifiedFields = () => {
    const modified = {};
    if (formData.flowTimeout !== initialData.flowTimeout && formData.flowTimeout !== "") {
      modified["Flow Timeout"] = parseInt(formData.flowTimeout);
    }
    if (formData.cacheMaxNum !== initialData.cacheMaxNum && formData.cacheMaxNum !== "") {
      modified["Cache Max Num"] = parseInt(formData.cacheMaxNum);
    }
    return modified;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const modifiedFields = getModifiedFields();
      const payload = {
        isUpdate: true,
        deviceId: deviceIpAddress,
        ...modifiedFields
      };

      const response = await fetch(UPDATE_FLOWREGEX_CONFIG_DATA, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.statusCode === 200) {
        const modifiedFieldNames = Object.keys(modifiedFields).join(", ");
        toast.success(`Successfully updated: ${modifiedFieldNames}`, {
          toastId: "update-flowregex-success",
          pauseOnFocusLoss: false
        });
        dispatch(getFlowregexConfigData(deviceIpAddress));
        setInitialData(formData);
      } else {
        toast.error(data.message, {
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

  const hasModifiedFields = Object.keys(getModifiedFields()).length > 0;

  return (
    <div className="p-3">
      {flowregexconfigdata ? (
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Flow Timeout (1-60)</label>
            <Input
              type="text"
              name="flowTimeout"
              value={formData.flowTimeout}
              onChange={handleInputChange}
              onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
              className="form-control"
              placeholder="default : 5"
              invalid={validationErrors.flowTimeout}
            />
            {validationErrors.flowTimeout && <FormFeedback>Value must be between 1 and 60</FormFeedback>}
          </div>

          <div className="mb-3">
            <label className="form-label">Cache Max Num (0-50)</label>
            <Input
              type="text" 
              name="cacheMaxNum"
              value={formData.cacheMaxNum}
              onChange={handleInputChange}
              onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
              className="form-control"
              placeholder="default : 0"
              invalid={validationErrors.cacheMaxNum}
            />
            {validationErrors.cacheMaxNum && <FormFeedback>Value must be between 0 and 50</FormFeedback>}
          </div>

          <Button 
            color="success"
            type="submit"
            disabled={isSaving || !hasModifiedFields || Object.values(validationErrors).some(Boolean)}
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