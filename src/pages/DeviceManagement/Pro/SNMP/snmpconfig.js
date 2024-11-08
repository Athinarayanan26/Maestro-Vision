import { React, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import axios from "axios";
import {
  Card,
  CardBody,
  CardHeader,
  Table,
  Button,
} from "reactstrap";

const SNMPConfiguration = (props) => {
  document.title = "PM-NMS | SNMP Configuration";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [isLoading, setIsLoading] = useState(false);
  const [initialValues, setInitialValues] = useState({
    snmp_open: 0,
    cpu_threshold: 80,
    port_threshold: 0,
    ram_threshold: 80,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(`http://localhost:8081/advance/snmp/config`, {
          deviceId: deviceIpAddress
        });
        setInitialValues({
          snmp_open: response.data["SNMP Open"],
          cpu_threshold: response.data["CPU Threshold"],
          port_threshold: response.data["Port Threshold"],
          ram_threshold: response.data["RAM Threshold"],
        });
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [dispatch, deviceIpAddress]);

  const snmpAddData = useFormik({
    enableReinitialize: true,
    initialValues: initialValues,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const response = await axios.post(`http://localhost:8081/advance/snmp/config`, {
          deviceId: deviceIpAddress,
          ...values
        });
        if (response?.status === 200) {
          toast.success("SNMP Configuration updated successfully", {
            toastId: "snmp-update-success",
            pauseOnFocusLoss: false
          });
        } else {
          toast.error("Failed to update SNMP Configuration", {
            toastId: "snmp-update-error",
            pauseOnFocusLoss: false
          });
        }
      } catch (error) {
        toast.error(error.message || "Failed to update SNMP Configuration", {
          toastId: "snmp-update-error",
          pauseOnFocusLoss: false
        });
      } finally {
        setIsLoading(false);
      }
    },
  });

  const handleSave = () => {
    snmpAddData.handleSubmit();
  };

  const isFormChanged = () => {
    return JSON.stringify(initialValues) !== JSON.stringify(snmpAddData.values);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <h4 className="card-title mb-0">SNMP Configuration</h4>
          <div
            className="col-auto"
            style={{ right: "10px", position: "absolute" }}
          >
            <Button
              type="button"
              className="btn btn-primary d-flex align-items-center gap-1"
              onClick={handleSave}
              id="saveconfig"
              disabled={!isFormChanged() || isLoading}
            >
              {isLoading ? <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : null}
              Save
            </Button>
          </div>
        </CardHeader>
        <CardBody>
          <div className="table-responsive">
            <Table className="table-striped table-nowrap align-middle mb-0">
              <tbody>
                <tr>
                  <td>
                    <input
                      type="number"
                      name="snmp_open"
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                      value={snmpAddData?.values.snmp_open}
                      onChange={snmpAddData.handleChange}
                      className="form-control"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      name="cpu_threshold"
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                      value={snmpAddData?.values.cpu_threshold}
                      onChange={snmpAddData.handleChange}
                      className="form-control"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      name="port_threshold"
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                      value={snmpAddData?.values.port_threshold}
                      onChange={snmpAddData.handleChange}
                      className="form-control"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      name="ram_threshold"
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                      value={snmpAddData?.values.ram_threshold}
                      onChange={snmpAddData.handleChange}
                      className="form-control"
                    />
                  </td>
                </tr>
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>
    </>
  );
};

export default SNMPConfiguration;
