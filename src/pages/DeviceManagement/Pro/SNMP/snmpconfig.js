import React, { forwardRef, useImperativeHandle, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { toast } from "react-toastify";

import axios from "axios";
import {
  Table,
  Button,
  FormFeedback,
  Spinner,
  UncontrolledTooltip
} from "reactstrap";
import { GET_SNMP_CONFIG, UPDATE_SNMP_CONFIG } from "../../../../helpers/url_helper";
import { buttonStyles, iconStyles } from "../CommonStyle";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';
const SNMPConfiguration = forwardRef((props, ref) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [isLoading, setIsLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useDeviceManagement();
  const defaultValues = {
    snmp_open: '',
    cpu_threshold: '',
    port_threshold: '',
    ram_threshold: ''
  };

  const placeholderValues = {
    snmp_open: 0,
    cpu_threshold: 80,
    port_threshold: 0,
    ram_threshold: 80
  };

  const [initialValues, setInitialValues] = useState(defaultValues);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.post(GET_SNMP_CONFIG, {
        deviceId: deviceIpAddress
      });
      const newValues = {
        snmp_open: response["SNMP Open"] !== null && response["SNMP Open"] !== undefined ? response["SNMP Open"] : '',
        cpu_threshold: response["CPU Threshold"] !== null && response["CPU Threshold"] !== undefined ? response["CPU Threshold"] : '',
        port_threshold: response["Port Threshold"] !== null && response["Port Threshold"] !== undefined ? response["Port Threshold"] : '',
        ram_threshold: response["RAM Threshold"] !== null && response["RAM Threshold"] !== undefined ? response["RAM Threshold"] : '',
      };
      setInitialValues(newValues);
      snmpAddData.resetForm({ values: newValues }); // Reset form with new values
    } catch (error) {
      console.error("Error fetching config:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [dispatch, deviceIpAddress]);

  const snmpAddData = useFormik({
    enableReinitialize: true,
    initialValues: initialValues,
    onSubmit: async (values) => {
      // Check if any values have changed
      const hasChanges = Object.keys(values).some(key => values[key] !== initialValues[key]);

      if (!hasChanges) {
        toast.info("No changes to save", {
          toastId: "no-changes",
          pauseOnFocusLoss: false
        });
        return;
      }

      setIsLoading(true);
      try {
        // Create payload with only modified fields
        const payload = {
          deviceId: deviceIpAddress,
          isUpdate: true
        };

        if (values.snmp_open !== initialValues.snmp_open) {
          payload["SNMP Open"] = values.snmp_open;
        }
        if (values.cpu_threshold !== initialValues.cpu_threshold) {
          payload["CPU Threshold"] = values.cpu_threshold;
        }
        if (values.port_threshold !== initialValues.port_threshold) {
          payload["Port Threshold"] = values.port_threshold;
        }
        if (values.ram_threshold !== initialValues.ram_threshold) {
          payload["RAM Threshold"] = values.ram_threshold;
        }

        const response = await axios.post(UPDATE_SNMP_CONFIG, payload);
        if (response?.statusCode === 200) {
          toast.success("SNMP Configuration updated successfully", {
            toastId: "snmp-update-success",
            pauseOnFocusLoss: false
          });
          await fetchData(); // Fetch updated data after successful update
        } else {
          toast.error(response?.message || "Failed to update SNMP Configuration", {
            toastId: "snmp-update-error",
            pauseOnFocusLoss: false
          });
          await fetchData(); 
        }
      } catch (error) {
        toast.error(error.message || "Failed to update SNMP Configuration", {
          toastId: "snmp-update-error",
          pauseOnFocusLoss: false
        });
        await fetchData(); 
      } finally {
        setIsLoading(false);
      }
    },
  });

  const handleSave = async () => {
    // Return the promise so parent can track loading state
    return snmpAddData.handleSubmit();
  };

  const isFormChanged = () => {
    return JSON.stringify(initialValues) !== JSON.stringify(snmpAddData.values);
  };

  useImperativeHandle(ref, () => ({
    handleSave,
    fetchData
  }));

  return (
    <Table className="table-striped table-nowrap align-middle mb-0">
      <thead>
        <tr>
          <th>SNMP Open</th>
          <th>CPU Threshold</th>
          <th>Port Threshold</th>
          <th>RAM Threshold</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {loading ? (
          <tr>
            <td colSpan="5" className="text-center">
              <Spinner />
            </td>
          </tr>
        ) : (
          <tr>
            <td>
              <input
                type="number"
                name="snmp_open"
                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                value={snmpAddData?.values.snmp_open !== "" ? snmpAddData?.values.snmp_open : ""}
                onChange={snmpAddData.handleChange}
                className="form-control"
                placeholder={placeholderValues.snmp_open}
              />
              <FormFeedback>Value must be between 0 and 100</FormFeedback>
            </td>
            <td>
              <input
                type="number"
                name="cpu_threshold"
                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                value={snmpAddData?.values.cpu_threshold !== "" ? snmpAddData?.values.cpu_threshold : ""}
                onChange={snmpAddData.handleChange}
                className="form-control"
                placeholder={placeholderValues.cpu_threshold}
              />
              <FormFeedback>Value must be between 0 and 100</FormFeedback>
            </td>
            <td>
              <input
                type="number"
                name="port_threshold"
                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                value={snmpAddData?.values.port_threshold !== "" ? snmpAddData?.values.port_threshold : ""}
                onChange={snmpAddData.handleChange}
                className="form-control"
                placeholder={placeholderValues.port_threshold}
              />
              <FormFeedback>Value must be between 0 and 100</FormFeedback>
            </td>
            <td>
              <input
                type="number"
                name="ram_threshold"
                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                value={snmpAddData?.values.ram_threshold !== "" ? snmpAddData?.values.ram_threshold : ""}
                onChange={snmpAddData.handleChange}
                className="form-control"
                placeholder={placeholderValues.ram_threshold}
              />
              <FormFeedback>Value must be between 0 and 100</FormFeedback>
            </td>
            <td>
              {isAdmin && (
                <div>
                  <Button
                    style={{
                      ...buttonStyles.iconButton,
                      ...buttonStyles.saveButton
                    }}
                    onClick={handleSave}
                    disabled={isLoading || !isFormChanged()}
                    id="saveBtn"
                  >
                    {isLoading ? (
                      <Spinner size="sm" style={iconStyles.spinner} />
                    ) : (
                      <i className="ri-save-line" style={iconStyles.base} />
                    )}
                  </Button>
                  <UncontrolledTooltip target="saveBtn">
                    Save SNMP Configuration
                  </UncontrolledTooltip>
                </div>
              )}
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
});

SNMPConfiguration.displayName = 'SNMPConfiguration';
export default SNMPConfiguration;
