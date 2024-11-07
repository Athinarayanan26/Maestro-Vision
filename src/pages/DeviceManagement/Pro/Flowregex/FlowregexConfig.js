import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getFlowregexConfigData } from "../../../../store/AdvancedPacketBroker/action";
import NoDataFound from "../NoData";
import { toast } from "react-toastify";
import { Button, Input, FormFeedback } from "reactstrap";
import { UPDATE_FLOWREGEX_CONFIG_DATA } from "../../../../helpers/url_helper";

const FlowregexConfig = React.forwardRef((props, ref) => {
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

  const getModifiedFields = () => {
    const modified = {};
    
    const currentTimeout = formData.flowTimeout?.toString().trim();
    const initialTimeout = initialData.flowTimeout?.toString().trim();
    const currentCache = formData.cacheMaxNum?.toString().trim();
    const initialCache = initialData.cacheMaxNum?.toString().trim();

    if (currentTimeout !== initialTimeout && currentTimeout !== "") {
      modified["Flow Timeout"] = parseInt(currentTimeout);
    }
    if (currentCache !== initialCache && currentCache !== "") {
      modified["Cache Max Num"] = parseInt(currentCache);
    }

    return modified;
  };

  const validateField = (key, value) => {
    if (!value || value.trim() === "") return true;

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

    const isValid = validateField(name, value);
    setValidationErrors(prev => ({
      ...prev,
      [name]: !isValid
    }));
  };

  const handleSave = async () => {
    const modifiedFields = getModifiedFields();
    if (!modifiedFields || Object.keys(modifiedFields).length === 0) {
      return false;
    }

    const payload = {
      isUpdate: true,
      deviceId: deviceIpAddress,
      ...modifiedFields
    };

    try {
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
        return true;
      } else {
        toast.error(data.message, {
          toastId: "update-flowregex-error",
          pauseOnFocusLoss: false
        });
        return false;
      }
    } catch (error) {
      toast.error("Something went wrong", {
        toastId: "update-flowregex-error",
        pauseOnFocusLoss: false
      });
      return false;
    }
  };

  React.useImperativeHandle(ref, () => ({
    handleSave,
    hasModifiedFields: () => {
      const modified = getModifiedFields();
      const hasModifications = Object.keys(modified).length > 0;
      const hasErrors = Object.values(validationErrors).some(Boolean);
      
      return hasModifications && !hasErrors;
    }
  }));

  if (flowregexconfigdata && Object.keys(flowregexconfigdata).length === 0) {
    return <NoDataFound />;
  }

  return (
    <div className="p-3">
      {flowregexconfigdata ? (
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6 mb-3">
              <label className="form-label">Flow Timeout (1-60)</label>
              <Input
                type="text"
                name="flowTimeout"
                value={formData.flowTimeout}
                onChange={handleInputChange}
                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                className="form-control"
                placeholder="default : 5"
                invalid={validationErrors.flowTimeout}
              />
              {validationErrors.flowTimeout && <FormFeedback>Value must be between 1 and 60</FormFeedback>}
            </div>

            <div className="col-12 col-sm-10 col-md-8 col-lg-6 mb-3">
              <label className="form-label">Cache Max Num (0-50)</label>
              <Input
                type="text"
                name="cacheMaxNum"
                value={formData.cacheMaxNum}
                onChange={handleInputChange}
                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                className="form-control"
                placeholder="default : 0"
                invalid={validationErrors.cacheMaxNum}
              />
              {validationErrors.cacheMaxNum && <FormFeedback>Value must be between 0 and 50</FormFeedback>}
            </div>
          </div>
        </form>
      ) : (
        <h2>No Flowregex configuration found.</h2>
      )}
    </div>
  );
});

FlowregexConfig.displayName = 'FlowregexConfig';

export default FlowregexConfig;