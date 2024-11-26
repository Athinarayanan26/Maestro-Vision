import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getSystemInfoData } from "../../../../store/AdvancedPacketBroker/action";
import { getDeviceCredentials } from "../../../../store/actions";
import { Card, CardBody } from "reactstrap";
import { getLicenseListAction } from "../../../../store/DevicesList/action";

const Systemlicense = () => {
  document.title = "MV-NMS | System License";
  const dispatch = useDispatch();
  const { id: deviceIpAddress } = useParams();

  const getlicensedata = useSelector(
    (state) => state.DevicesListData.getlicenselistdata
  );

  useEffect(() => {
    dispatch(getSystemInfoData(deviceIpAddress));
    dispatch(getLicenseListAction({ deviceId: deviceIpAddress }));
    dispatch(getDeviceCredentials({ deviceId: deviceIpAddress }));
  }, [dispatch, deviceIpAddress]);

  const licenseInfo = [
    { label: "License Key", value: getlicensedata?.license_key },
    {
      label: "Status",
      value: getlicensedata.validity === "valid" ? (
        <span className="badge bg-success">License verified</span>
      ) : (
        <span className="badge bg-danger">License not verified</span>
      ),
    },
    { label: "Validity", value: getlicensedata?.life_time },
    { label: "Support End Date", value: getlicensedata?.support_end_date },
  ];

  return (
    <div className="card border-2 p-2 shadow-md bg-light rounded">
      {licenseInfo.map((item, index) => (
        <div
          key={index}
          className="d-flex justify-content-between align-items-center mb-2"
        >
          <span>{item.label}:</span>
          <span>{item.value}</span>
        </div>
      ))}
    </div>
  );
};

export default Systemlicense;