import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getFlowregexConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { toast } from "react-toastify";
import { Input, FormFeedback, Spinner, Button, UncontrolledTooltip } from "reactstrap";
import { UPDATE_FLOWREGEX_CONFIG_DATA } from "../../../../helpers/url_helper";

const FlowregexConfig = React.forwardRef((props, ref) => {
  document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "MV-NMS" : "MV-NMS" + " | FLOWREGEX Information";

  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [formData, setFormData] = useState({
    "Flow Timeout": "",
    "Cache Max Num": ""
  });
  const [initialData, setInitialData] = useState({
    "Flow Timeout": "",
    "Cache Max Num": ""
  });
  const [validationErrors, setValidationErrors] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const flowregexconfigdata = useSelector(
    (state) => state.AdvancedPP_reducer.pro_getflowregexconfig
  );

  useEffect(() => {
    dispatch(getFlowregexConfigData(deviceIpAddress));
  }, [dispatch, deviceIpAddress]);

  useEffect(() => {
    if (flowregexconfigdata) {
      setFormData({
        "Flow Timeout": flowregexconfigdata["Flow Timeout"] || "",
        "Cache Max Num": flowregexconfigdata["Cache Max Num"] || ""
      });
      setInitialData({
        "Flow Timeout": flowregexconfigdata["Flow Timeout"] || "",
        "Cache Max Num": flowregexconfigdata["Cache Max Num"] || ""
      });
      setIsLoading(false);
    }
  }, [flowregexconfigdata]);

  const getModifiedFields = () => {
    const modified = {};
    
    Object.keys(formData).forEach(key => {
      const currentValue = formData[key]?.toString().trim();
      const initialValue = initialData[key]?.toString().trim();
      
      if (currentValue !== initialValue && currentValue !== "") {
        modified[key] = parseInt(currentValue);
      }
    });

    return modified;
  };

  const validateField = (key, value) => {
    if (!value || value.trim() === "") return true;

    const rules = {
      "Flow Timeout": { min: 1, max: 60 },
      "Cache Max Num": { min: 0, max: 50 }
    };
    
    const rule = rules[key];
    if (!rule) return true;

    const numValue = parseInt(value);
    return !isNaN(numValue) && numValue >= rule.min && numValue <= rule.max;
  };

  const handleInputChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value
    }));

    const isValid = validateField(key, value);
    setValidationErrors(prev => ({
      ...prev,
      [key]: !isValid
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
        toast.success("Successfully updated configuration", {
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

  return (
    <div className="p-3">
      <div className="row g-3 mb-4" style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        {["Flow Timeout", "Cache Max Num"].map((key, index) => (
          <div key={key} className="col-md-6" style={{
            maxWidth: '500px'
          }}>
            <div style={{
              padding: '8px 16px',
              background: '#fff',
              borderRadius: '6px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              height: '100%',
              borderLeft: index === 1 ? '1px solid #dee2e6' : 'none',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%'
              }}>
                <span style={{
                  fontSize: '14px',
                  color: '#333',
                  fontWeight: '500'
                }}>
                  {key} ({key === "Flow Timeout" ? "1-60" : "0-50"})
                </span>
                <div className="d-flex align-items-center" style={{ margin: 0 }}>
                  {isLoading ? (
                    <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                  ) : (
                    <Input
                      type="text"
                      value={formData[key]}
                      onChange={(e) => handleInputChange(key, e.target.value)}
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                      placeholder={`default : ${key === "Flow Timeout" ? "5" : "0"}`}
                      invalid={validationErrors[key]}
                      style={{
                        width: '120px',
                        height: '32px',
                        fontSize: '14px',
                        padding: '4px 8px'
                      }}
                    />
                  )}
                </div>
              </div>
              {validationErrors[key] && 
                <div className="w-100">
                  <FormFeedback style={{display: 'block'}}>Value must be between {key === "Flow Timeout" ? "1 and 60" : "0 and 50"}</FormFeedback>
                </div>
              }
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

FlowregexConfig.displayName = 'FlowregexConfig';

export default FlowregexConfig;