import React, { useState, useEffect } from "react";
import { Card, CardBody, Container, Row, Col, Table, Spinner } from "reactstrap";
import { useParams } from "react-router-dom";
import axios from "axios";
import { GET_LICENSE_DATA } from "../../../../../helpers/url_helper";
import NoDataFound from "../../NoData";

const License = () => {
  const [licenseData, setLicenseData] = useState(null);
  const [loading, setLoading] = useState(false);
  const { id: deviceId } = useParams();

  useEffect(() => {
    const fetchLicenseData = async () => {
      setLoading(true);
      try {
        const response = await axios.post(GET_LICENSE_DATA, {
          deviceId: deviceId
        });
        setLicenseData(response || {});
      } catch (error) {
        console.error("Error fetching license data:", error);
      }
      setLoading(false);
    };

    fetchLicenseData();
  }, [deviceId]);

  const capitalizeAndFormat = (str) => {
    return str.split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  if (loading) {
    return <div className="text-center"><Spinner /></div>;
  }

  if (!licenseData || Object.keys(licenseData).length === 0) {
    return <NoDataFound />;
  }

  // Split data into three arrays for three tables
  const entries = Object.entries(licenseData);
  const chunkSize = Math.ceil(entries.length / 3);
  const firstPart = entries.slice(0, chunkSize);
  const secondPart = entries.slice(chunkSize, chunkSize * 2);
  const thirdPart = entries.slice(chunkSize * 2);

  return (
    <React.Fragment>
      <div className="row">
        <div className="col-md-4">
          <div className="table-responsive">
            <Table className="table-striped table-bordered mb-0">
              <tbody>
                {firstPart.map(([key, value], index) => (
                  <tr key={index}>
                    <td className="text-center">{capitalizeAndFormat(key)}</td>
                    <td className="text-center">
                      {typeof value === 'object' && value !== null
                        ? Object.entries(value).map(([k, v]) => (
                            <div key={k}>
                              <strong>{capitalizeAndFormat(k)}:</strong> {v}
                            </div>
                          ))
                        : String(value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </div>

        <div className="col-md-4">
          <div className="table-responsive">
            <Table className="table-striped table-bordered mb-0">
              <tbody>
                {secondPart.map(([key, value], index) => (
                  <tr key={index}>
                    <td className="text-center">{capitalizeAndFormat(key)}</td>
                    <td className="text-center">
                      {typeof value === 'object' && value !== null
                        ? Object.entries(value).map(([k, v]) => (
                            <div key={k}>
                              <strong>{capitalizeAndFormat(k)}:</strong> {v}
                            </div>
                          ))
                        : String(value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </div>

        <div className="col-md-4">
          <div className="table-responsive">
            <Table className="table-striped table-bordered mb-0">
              <tbody>
                {thirdPart.map(([key, value], index) => (
                  <tr key={index}>
                    <td className="text-center">{capitalizeAndFormat(key)}</td>
                    <td className="text-center">
                      {typeof value === 'object' && value !== null
                        ? Object.entries(value).map(([k, v]) => (
                            <div key={k}>
                              <strong>{capitalizeAndFormat(k)}:</strong> {v}
                            </div>
                          ))
                        : String(value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default License;
