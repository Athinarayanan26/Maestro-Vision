import { Button, Card, CardBody, Input } from "reactstrap";
import Loader from "../../../../../Components/Common/Loader";
import { useEffect, useState } from "react";
import "./style.css";

export const LoadingState = () => (
  <Card>
    <CardBody>
      <Loading />
    </CardBody>
  </Card>
);
export const Loading = () => (
  <div className="text-center py-4">
    <Loader color="primary" />
    <p className="mt-2">Loading configuration...</p>
  </div>
);
export const EmptyState = ({
  message = "Select an interface to view configuration",
}) => (
  <Card>
    <CardBody>
      <div className="text-center py-4 text-muted">
        <p className="text-muted">{message}</p>
      </div>
    </CardBody>
  </Card>
);

export const RuleToActionEditor = ({ value, onChange }) => {
  const [ruleInput, setRuleInput] = useState("");
  const [actionInput, setActionInput] = useState("");
  const [pairs, setPairs] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      if (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
      ) {
        const initialPairs = Object.entries(value).map(([rule, action]) => ({
          rule: rule?.trim?.() || "",
          action: action?.toString?.().trim?.() || "",
        }));
        setPairs(initialPairs);
      } else {
        const initialPairs = value
          ? value
              .split(",")
              .map((pair) => {
                const [rule, action] = pair.split(":");
                return {
                  rule: rule?.trim() || "",
                  action: action?.trim() || "",
                };
              })
              .filter(
                (pair) =>
                  pair.rule &&
                  pair.action &&
                  !isNaN(pair.rule) &&
                  !isNaN(pair.action)
              )
          : [];
        setPairs(initialPairs);
      }
    } catch (e) {
      console.error(e);
      setPairs([]);
    }
  }, [value]);

  const handleAddPair = () => {
    // Validate both fields are numbers
    if (!ruleInput || !actionInput) {
      setError("Both rule and action must have values");
      return;
    }

    if (isNaN(ruleInput)) {
      setError("Rule must be a number");
      return;
    }

    if (isNaN(actionInput)) {
      setError("Action must be a number");
      return;
    }

    // Check for duplicate rules
    if (pairs.some((pair) => pair.rule === ruleInput)) {
      setError(`Rule ${ruleInput} already exists`);
      return;
    }

    const newPair = {
      rule: ruleInput.trim(),
      action: actionInput.trim(),
    };

    const newPairs = [...pairs, newPair];
    setPairs(newPairs);
    onChange(newPairs.map((p) => `${p.rule}:${p.action}`).join(","));
    setRuleInput("");
    setActionInput("");
    setError(null);
  };

  const handleRemovePair = (index) => {
    const newPairs = pairs.filter((_, i) => i !== index);
    setPairs(newPairs);
    onChange(newPairs.map((p) => `${p.rule}:${p.action}`).join(","));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddPair();
    }
  };

  // Only allow numeric input
  const handleNumericInput = (e, setter) => {
    const value = e.target.value;
    if (value === "" || /^[0-9\b]+$/.test(value)) {
      setter(value);
    }
  };

  return (
    <div className="rule-tag-editor">
      <div className="d-flex align-items-center mb-2 gap-2">
        <Input
          type="text"
          value={ruleInput}
          onChange={(e) => handleNumericInput(e, setRuleInput)}
          onKeyDown={handleKeyDown}
          placeholder="Rule (must be unique)"
          className="flex-grow-1"
          invalid={!!error}
        />
        <span>:</span>
        <Input
          type="text"
          value={actionInput}
          onChange={(e) => handleNumericInput(e, setActionInput)}
          onKeyDown={handleKeyDown}
          placeholder="Action number"
          className="flex-grow-1"
          invalid={!!error}
        />
        <Button
          color="primary"
          size="sm"
          onClick={handleAddPair}
          disabled={!ruleInput || !actionInput}
          style={{ minWidth: "30px" }}
        >
          <i className="ri-add-line" style={{ fontSize: "14px" }}></i>
        </Button>
      </div>

      {error && <div className="text-danger small mb-2">{error}</div>}

      <div className="d-flex flex-wrap gap-2 mb-2">
        {pairs.map((pair, index) => (
          <div
            key={index}
            className="badge bg-primary d-flex align-items-center"
          >
            <span className="me-1">
              {pair.rule}:{pair.action}
            </span>
            <button
              type="button"
              className="btn-close btn-close-white"
              aria-label="Remove"
              onClick={() => handleRemovePair(index)}
              style={{ fontSize: "10px" }}
            />
          </div>
        ))}
      </div>

      {pairs.length === 0 && (
        <div className="small text-muted">
          No rules added. Enter numeric values for rule and action
        </div>
      )}
    </div>
  );
};
