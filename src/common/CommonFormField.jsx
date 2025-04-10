import React from "react";
import { Input, Label } from "reactstrap";

/**
 * Reusable form field that supports text, select, checkbox, and switch.
 *
 * @param {string} fieldKey - Unique identifier for the field.
 * @param {string} label - Label for the field.
 * @param {*} value - Current field value.
 * @param {function} onChange - Callback when value changes.
 * @param {string} type - Input type (text, select, checkbox, number, etc.).
 * @param {array} options - For select inputs.
 * @param {boolean} useSwitch - Whether to render a toggle switch for boolean.
 * @param {boolean} disabled - Optional flag to disable the input.
 */

const CommonFormField = ({ field, value, onChange, staticOptions }) => {
  const handleChange = (e) => {
    const { type, checked, value: inputValue } = e.target;

    let finalValue;
    if (type === "checkbox") {
      finalValue = checked;
    } else if (type === "number") {
      finalValue = inputValue === "" ? "" : parseInt(inputValue, 10);
    } else {
      finalValue = inputValue;
    }

    onChange(field, finalValue);
  };

  const renderInput = () => {
    // Render select input if field has predefined options
    if (staticOptions?.[field]) {
      return (
        <Input type="select" value={value || ""} onChange={handleChange}>
          <option value="">Select {field}</option>
          {staticOptions[field].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Input>
      );
    }

    // Render checkbox for boolean fields (switch-like)
    if (typeof value === "boolean") {
      return (
        <div className="form-check form-switch">
          <Input
            type="checkbox"
            className="form-check-input"
            checked={value}
            onChange={handleChange}
          />
          {/* <Label className="form-check-label ms-2">
            {value ? "Enabled" : "Disabled"}
          </Label> */}
        </div>
      );
    }

    // Render numeric or text input
    return (
      <Input
        type={typeof value === "number" ? "number" : "text"}
        value={value ?? ""}
        onChange={handleChange}
      />
    );
  };

  return (
    <div>
      <Label className="form-label">{field}</Label>
      {renderInput()}
    </div>
  );
};

export default CommonFormField;
