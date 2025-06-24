import React, {
  forwardRef,
  useImperativeHandle,
  useEffect,
  useState,
} from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import {
  Table,
  Button,
  FormFeedback,
  Spinner,
  UncontrolledTooltip,
} from "reactstrap";
import { buttonStyles, iconStyles } from "../CommonStyle";
import { useDeviceManagement } from "../../Context/DeviceManagementContext";
import {
  getSnmpConfig,
  updateSnmpConfig,
} from "../../../../helpers/backend_helper";
import { SNMP_INPUT_FIELDS } from "../../../../common/locale";

const SNMPConfiguration = forwardRef((props, ref) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [isLoading, setIsLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useDeviceManagement();

  const defaultValues = {
    snmp_open: "",
    cpu_threshold: "",
    port_threshold: "",
    ram_threshold: "",
  };

  const placeholderValues = {
    snmp_open: 0,
    cpu_threshold: 80,
    port_threshold: 0,
    ram_threshold: 80,
  };

  const [initialValues, setInitialValues] = useState(defaultValues);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await getSnmpConfig({ deviceId: deviceIpAddress });

      const newValues = {
        snmp_open: response["SNMP Open"] ?? "",
        cpu_threshold: response["CPU Threshold"] ?? "",
        port_threshold: response["Port Threshold"] ?? "",
        ram_threshold: response["RAM Threshold"] ?? "",
      };
      setInitialValues(newValues);
      snmpAddData.resetForm({ values: newValues });
    } catch (error) {
      console.error("Error fetching config:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [dispatch, deviceIpAddress]);

  const validationSchema = Yup.object({
    snmp_open: Yup.number().min(0).max(100),
    cpu_threshold: Yup.number().min(0).max(100),
    port_threshold: Yup.number().min(0).max(100),
    ram_threshold: Yup.number().min(0).max(100),
  });

  const snmpAddData = useFormik({
    enableReinitialize: true,
    initialValues: initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const hasChanges = Object.keys(values).some(
        (key) => Number(values[key]) !== Number(initialValues[key])
      );

      if (!hasChanges) {
        toast.info("No changes to save", {
          toastId: "no-changes",
          pauseOnFocusLoss: false,
        });
        return;
      }

      setIsLoading(true);
      try {
        const payload = { deviceId: deviceIpAddress, isUpdate: true };

        if (Number(values.snmp_open) !== Number(initialValues.snmp_open))
          payload["SNMP Open"] = values.snmp_open;
        if (
          Number(values.cpu_threshold) !== Number(initialValues.cpu_threshold)
        )
          payload["CPU Threshold"] = values.cpu_threshold;
        if (
          Number(values.port_threshold) !== Number(initialValues.port_threshold)
        )
          payload["Port Threshold"] = values.port_threshold;
        if (
          Number(values.ram_threshold) !== Number(initialValues.ram_threshold)
        )
          payload["RAM Threshold"] = values.ram_threshold;

        const response = await updateSnmpConfig(payload);
        if (response?.statusCode === 200) {
          toast.success("SNMP Configuration updated successfully");
          await fetchData();
        } else {
          toast.error(
            response?.message || "Failed to update SNMP Configuration"
          );
          await fetchData();
        }
      } catch (error) {
        toast.error(error.message || "Failed to update SNMP Configuration");
        await fetchData();
      } finally {
        setIsLoading(false);
      }
    },
  });

  const handleSave = async () => {
    return snmpAddData.handleSubmit();
  };

  const isFormChanged = () => {
    return (
      JSON.stringify(
        Object.fromEntries(
          Object.entries(snmpAddData.values).map(([k, v]) => [k, Number(v)])
        )
      ) !==
      JSON.stringify(
        Object.fromEntries(
          Object.entries(initialValues).map(([k, v]) => [k, Number(v)])
        )
      )
    );
  };

  const disableWheelOnNumberInput = (e) => {
    e.target.addEventListener("wheel", (e) => e.preventDefault(), {
      passive: false,
    });
  };

  useImperativeHandle(ref, () => ({
    handleSave,
    fetchData,
  }));

  return (
    <div className="table-responsive">
      <Table className="table-striped table-nowrap align-middle mb-0">
        <thead>
          <tr>
            {SNMP_INPUT_FIELDS.map((field) => (
              <th key={field.name}>{field.label}</th>
            ))}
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
              {SNMP_INPUT_FIELDS.map((field) => (
                <td key={field.name}>
                  <input
                    type="number"
                    name={field.name}
                    onFocus={disableWheelOnNumberInput}
                    value={snmpAddData?.values[field.name] || ""}
                    onChange={snmpAddData.handleChange}
                    className="form-control"
                    placeholder={placeholderValues[field.name]}
                  />
                  {snmpAddData.errors[field.name] &&
                    snmpAddData.touched[field.name] && (
                      <FormFeedback className="d-block">
                        {snmpAddData.errors[field.name]}
                      </FormFeedback>
                    )}
                </td>
              ))}
              <td>
                {isAdmin && (
                  <div>
                    <Button
                      style={{
                        ...buttonStyles.iconButton,
                        ...buttonStyles.saveButton,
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
    </div>
  );
});

SNMPConfiguration.displayName = "SNMPConfiguration";
export default SNMPConfiguration;
