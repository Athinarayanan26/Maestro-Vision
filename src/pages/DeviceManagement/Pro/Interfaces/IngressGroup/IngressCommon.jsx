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

  useEffect(() => {
    if (error) setError(null);
  }, [ruleInput, actionInput]);

  const handleAddPair = () => {
    const trimmedRule = ruleInput.trim();
    const trimmedAction = actionInput.trim();

    if (!trimmedRule || !trimmedAction) {
      setError("Both rule and action must have values");
      return;
    }

    if (isNaN(trimmedRule)) {
      setError("Rule must be a number");
      return;
    }

    if (isNaN(trimmedAction)) {
      setError("Action must be a number");
      return;
    }

    const existingPair = pairs.find((pair) => pair.rule === trimmedRule);

    if (existingPair) {
      if (existingPair.action !== "0") {
        setError(`Rule ${trimmedRule} already exists`);
        return;
      } else {
        // Update the action from "0" to new value
        const updatedPairs = pairs.map((pair) =>
          pair.rule === trimmedRule
            ? { rule: trimmedRule, action: trimmedAction }
            : pair
        );
        setPairs(updatedPairs);
        onChange?.(updatedPairs.map((p) => `${p.rule}:${p.action}`).join(","));
        setRuleInput("");
        setActionInput("");
        setError(null);
        return;
      }
    }

    const newPair = {
      rule: trimmedRule,
      action: trimmedAction,
    };

    const newPairs = [...pairs, newPair];
    setPairs(newPairs);
    onChange?.(newPairs.map((p) => `${p.rule}:${p.action}`).join(","));
    setRuleInput("");
    setActionInput("");
    setError(null);
  };

  const handleRemovePair = (index) => {
    const currentPair = pairs[index];
    const pairKey = `${currentPair.rule}:${currentPair.action}`;

    // Create a Set of original value pairs (either from object or string)
    let originalPairsSet = new Set();
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      originalPairsSet = new Set(
        Object.entries(value).map(
          ([rule, action]) => `${rule.trim?.()}:${action?.toString().trim?.()}`
        )
      );
    } else if (typeof value === "string") {
      originalPairsSet = new Set(
        value
          .split(",")
          .map((pair) => pair.trim())
          .filter((pair) => pair.includes(":"))
      );
    }

    let updatedPairs = [...pairs];

    if (originalPairsSet.has(pairKey)) {
      updatedPairs[index].action = "0";
    } else {
      updatedPairs = updatedPairs.filter((_, i) => i !== index);
    }

    setPairs(updatedPairs);
    onChange?.(updatedPairs.map((p) => `${p.rule}:${p.action}`).join(","));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddPair();
    }
  };

  const handleNumericInput = (e, setter) => {
    const val = e.target.value;
    if (val === "" || /^[0-9\b]+$/.test(val)) {
      setter(val);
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
          placeholder="Rule"
          className="flex-grow-1"
          invalid={!!error}
          onBlur={() => {
            if (ruleInput && actionInput) handleAddPair();
          }}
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
          onBlur={() => {
            if (ruleInput && actionInput) handleAddPair();
          }}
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
        {pairs
          .filter((pair) => Number(pair.action) !== 0)
          .map((pair, index) => (
            <div
              key={`${pair.rule}-${pair.action}`}
              className="badge bg-primary d-flex align-items-center px-2"
            >
              <span className="me-1">
                {pair.rule} : {pair.action}
              </span>
              <button
                type="button"
                className="btn-close btn-close-white"
                aria-label={`Remove rule ${pair.rule}`}
                onClick={() => handleRemovePair(index)}
                style={{ fontSize: "8px" }}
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
