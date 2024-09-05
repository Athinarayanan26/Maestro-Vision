import { React, useEffect, useState } from "react";
import Loader from "../../../../Components/Common/Loader";
import { getSNMPConfByDeviceID } from "../../../../store/SNMP/action";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import {
  Card,
  CardBody,
  CardHeader,
  Table,
} from "reactstrap";

const SNMPConfiguration = (props) => {
  document.title = "PM-NMS | SNMP Configuration";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [isEditing, setIsEditing] = useState(false);

  const { snmpConfData } = useSelector((state) => ({
    snmpConfData: state?.SNMP?.snmpConfData,
  }));

  useEffect(() => {
    dispatch(getSNMPConfByDeviceID(deviceIpAddress));
  }, [dispatch, deviceIpAddress]);

  const snmpAddData = useFormik({
    enableReinitialize: true,
    initialValues: {
      snmp_open: snmpConfData?.snmp_open || 0,
      cpu_threshold: snmpConfData?.cpu_threshold || 80,
      port_threshold: snmpConfData?.port_threshold || 0,
      ram_threshold: snmpConfData?.ram_threshold || 80,
    },
    onSubmit: async (values) => {
      try {
        const response = await axios.post(`/api/snmp/config/${deviceIpAddress}`, values);
        if (response.status === 200) {
          setIsEditing(false);
          dispatch(getSNMPConfByDeviceID(deviceIpAddress));
          toast.success("SNMP Configuration updated successfully");
        } else {
          toast.error("Failed to update SNMP Configuration");
        }
      } catch (error) {
        toast.error(error.message || "Failed to update SNMP Configuration");
      }
    },
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    snmpAddData.handleSubmit();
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
            {!isEditing ? (
              <button
                type="button"
                className="btn btn-success d-flex align-items-center gap-1"
                onClick={handleEdit}
                id="editconfig"
              >
                Edit
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary d-flex align-items-center gap-1"
                onClick={handleSave}
                id="saveconfig"
              >
                Save
              </button>
            )}
          </div>
        </CardHeader>
        <CardBody>
          <div className="table-responsive">
            <Table className="table-striped table-nowrap align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">SNMP Open</th>
                  <th scope="col">CPU Threshold</th>
                  <th scope="col">Port Threshold</th>
                  <th scope="col">RAM Threshold</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    {isEditing ? (
                      <input
                        type="number"
                        name="snmp_open"
                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        value={snmpAddData?.values.snmp_open}
                        onChange={snmpAddData.handleChange}
                        className="form-control"
                      />
                    ) : (
                      snmpConfData?.snmp_open
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input
                        type="number"
                        name="cpu_threshold"
                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        value={snmpAddData?.values.cpu_threshold}
                        onChange={snmpAddData.handleChange}
                        className="form-control"
                      />
                    ) : (
                      snmpConfData?.cpu_threshold
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input
                        type="number"
                        name="port_threshold"
                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        value={snmpAddData?.values.port_threshold}
                        onChange={snmpAddData.handleChange}
                        className="form-control"
                      />
                    ) : (
                      snmpConfData?.port_threshold
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input
                        type="number"
                        name="ram_threshold"
                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        value={snmpAddData?.values.ram_threshold}
                        onChange={snmpAddData.handleChange}
                        className="form-control"
                      />
                    ) : (
                      snmpConfData?.ram_threshold
                    )}
                  </td>
                </tr>
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>

      <ToastContainer />
    </>
  );
};

export default SNMPConfiguration;
