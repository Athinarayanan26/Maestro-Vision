// Enhanced ToggleSwitch that works with Formik and handles form events
import React from "react";

const ToggleSwitch = ({ 
  id, 
  isEnabled, 
  onToggle, 
  onChange, 
  onBlur, 
  isDisabled,
  name // Add name for Formik integration
}) => {
  // Create a hidden input to handle Formik integration
  return (
    <div className="form-check form-switch">
      {/* Visible toggle switch */}
      <input
        type="checkbox"
        className="form-check-input"
        id={id}
        checked={isEnabled === 1}
        onChange={(e) => {
          // Calculate new value
          const newValue = isEnabled === 1 ? 0 : 1;
          
          // Call our custom toggle handler
          onToggle(newValue);
          
          // If Formik's onChange was provided, call it with a synthetic event
          // that mimics the behavior of the numeric input
          if (onChange) {
            const syntheticEvent = {
              target: {
                id: id, 
                name: name || id,
                value: newValue,
                type: 'number'
              }
            };
            onChange(syntheticEvent);
          }
        }}
        onBlur={(e) => {
          // If Formik's onBlur was provided, call it with a synthetic event
          if (onBlur) {
            const syntheticEvent = {
              target: {
                id: id,
                name: name || id,
                value: isEnabled,
                type: 'number'
              }
            };
            onBlur(syntheticEvent);
          }
        }}
        disabled={isDisabled}
        style={{ 
          cursor: isDisabled ? "not-allowed" : "pointer",
          width: "40px",
          height: "20px"
        }}
      />
      
      {/* Hidden input to maintain numeric value for form submission */}
      <input 
        type="hidden"
        id={`${id}-hidden`}
        name={name || id}
        value={isEnabled}
      />
      
      <label 
        className="form-check-label" 
        htmlFor={id}
        style={{ marginLeft: "8px", userSelect: "none" }}
      >
        
      </label>
    </div>
  );
};

export default ToggleSwitch;