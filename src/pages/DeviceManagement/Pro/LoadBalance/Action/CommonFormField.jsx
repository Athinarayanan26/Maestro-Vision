import React from "react";
import { Input, Label } from "reactstrap";
import MultiSelect from "react-multi-select-component"; // adjust your import if needed

/**
 * Generic reusable form field
 *
 * @param {string} field - Unique field key (can be dot path for Formik)
 * @param {string} label - Field label
 * @param {*} value - Field value
 * @param {function} onChange - Called as onChange(field, value)
 * @param {string} type - Field type: text | select | multiselect | checkbox | switch | number
 * @param {array} options - For select or multiselect
 * @param {boolean} isCreatable - Allow creating new options in MultiSelect
 * @param {boolean} disabled - Disable input
 * @param {string} placeholder - Placeholder text
 * @param {boolean} sort - Auto-sort options alphabetically
 * @param {string} customClassName - Optional custom wrapper class
 * @param {string} helpText - Optional help text below input
 */
const CommonFormField = ({
  field,
  label,
  value,
  onChange,
  type = "text",
  options = [],
  isCreatable = false,
  disabled = false,
  placeholder = "",
  sort = false,
  customClassName = "",
  helpText = "",
}) => {
  const handleChange = (e) => {
    const { type: inputType, checked, value: inputValue } = e.target;

    let finalValue;
    if (inputType === "checkbox") {
      finalValue = checked;
    } else if (inputType === "number") {
      finalValue = inputValue === "" ? "" : parseInt(inputValue, 10);
    } else {
      finalValue = inputValue;
    }

    onChange(field, finalValue);
  };

  const handleMultiSelectChange = (selected) => {
    onChange(field, selected);
  };

  const renderInput = () => {
    // ✅ MultiSelect
    if (type === "multiselect") {
      const sortedOptions = sort
        ? [...options].sort((a, b) =>
            a.value.localeCompare(b.value, undefined, { numeric: true })
          )
        : options;

      return (
        <MultiSelect
          options={sortedOptions}
          value={value || []}
          onChange={handleMultiSelectChange}
          labelledBy={label || `Select ${field}`}
          isCreatable={isCreatable}
          disabled={disabled}
        />
      );
    }

    // ✅ Select dropdown
    if (type === "select") {
      const sortedOptions = sort
        ? [...options].sort((a, b) =>
            (a.label || a).localeCompare(b.label || b, undefined, {
              numeric: true,
            })
          )
        : options;

      return (
        <Input
          type="select"
          value={value || ""}
          onChange={handleChange}
          disabled={disabled}
        >
          <option value="">{placeholder || `Select ${label}`}</option>
          {sortedOptions.map((option) => (
            <option key={option.value || option} value={option.value || option}>
              {option.label || option}
            </option>
          ))}
        </Input>
      );
    }

    // ✅ Checkbox / Switch
    if (
      type === "checkbox" ||
      type === "switch" ||
      typeof value === "boolean"
    ) {
      return (
        <div className="form-check form-switch">
          <Input
            type="checkbox"
            className="form-check-input"
            checked={value}
            onChange={handleChange}
            disabled={disabled}
          />
        </div>
      );
    }

    // ✅ Number
    if (type === "number") {
      return (
        <Input
          type="number"
          value={value ?? ""}
          onChange={handleChange}
          disabled={disabled}
          placeholder={placeholder}
        />
      );
    }

    // ✅ Default text
    return (
      <Input
        type="text"
        value={value ?? ""}
        onChange={handleChange}
        disabled={disabled}
        placeholder={placeholder}
      />
    );
  };

  return (
    <div className={`mb-1 ${customClassName}`}>
      {label && <Label className="form-label mb-0">{label}</Label>}
      {renderInput()}
      {helpText && <small className="form-text text-muted">{helpText}</small>}
    </div>
  );
};

export default CommonFormField;
