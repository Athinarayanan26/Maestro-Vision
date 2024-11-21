import React from "react";
import { useSelector } from "react-redux";
import { Table, Spinner } from "reactstrap";
import NoDataFound from "../NoData";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getSystemInfoData } from "../../../../store/AdvancedPacketBroker/action";
const SystemInformation = () => {
  const devicesystemdata = useSelector(
    (state) => state.AdvancedPP_reducer.pro_getsysteminfo?.data
  );
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  useEffect(() => {
    dispatch(getSystemInfoData(deviceIpAddress));
  }, [dispatch, deviceIpAddress]);
  const formatValue = (value) => {
    if (value === null || value === undefined) return '';
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    return value.toString();
  };

  const SystemInfoTableRow = devicesystemdata ? 
    Object.entries(devicesystemdata)
      .map(([key, value]) => ({
        label: key,
        value: formatValue(value)
      })) : [];

  const columnSize = 2;
  const groupedRows = Array.from(
    { length: Math.ceil(SystemInfoTableRow.length / columnSize) },
    (_, index) =>
      SystemInfoTableRow.slice(index * columnSize, (index + 1) * columnSize)
  );

  return (
    <Table className="align-middle mb-0" hover responsive>
      <tbody>
        {!devicesystemdata ? (
          <tr>
            <td colSpan={columnSize * 2} className="text-center">
              <NoDataFound />
            </td>
          </tr>
        ) : (
          groupedRows.map((rowGroup, index) => (
            <tr key={index}>
              {rowGroup.map((row, rowIndex) => (
                <React.Fragment key={rowIndex}>
                  <td>
                    <strong>{row.label}</strong>
                  </td>
                  <td>{row.value}</td>
                </React.Fragment>
              ))}
              {rowGroup.length < columnSize &&
                Array.from(
                  { length: columnSize - rowGroup.length },
                  (_, emptyIndex) => (
                    <React.Fragment key={`empty-${emptyIndex}`}>
                      <td></td>
                      <td></td>
                    </React.Fragment>
                  )
                )}
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
};

export default SystemInformation;