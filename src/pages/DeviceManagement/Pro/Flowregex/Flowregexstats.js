import React, { useState, useEffect } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import FlowregexConfig from "./FlowregexConfig"
import './VerticalTabs.css';
import {
    Table,
    Card,
    CardBody,
    CardHeader,
    Col,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
    Row,
    UncontrolledTooltip,
  } from "reactstrap";

import { getFlowregexStatData } from "../../../../store/AdvancedPacketBroker/action";

function Flowregexstats() {
    document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | FLOWREGEX Information";
      const sysInfo = {};
      const dispatch = useDispatch();
      const deviceIpAddress = useParams().id;
      const deviceosVersion = useParams().osVersion;
      const flowregexstatdata = useSelector(
        (state) => state.AdvancedPP_reducer.pro_getflowregexstat
      );
      useEffect(() => {
        dispatch(getFlowregexStatData(deviceIpAddress));
      }, [dispatch]);

      const capitalizeAndSplit = (str) => {
        const words = str.split(/(?=[A-Z])/);
        return words
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
      };

      let SystemInfoTableRow = [];

      if (flowregexstatdata) {
        SystemInfoTableRow = Object.entries(flowregexstatdata).map(([key, value]) => ({
          label: capitalizeAndSplit(key),
          value: value !== null && value !== undefined ? value.toString() : '',
        }));
      }
    
      const columnSize = 2;
      const groupedRows = Array.from(
        { length: Math.ceil(SystemInfoTableRow.length / columnSize) },
        (_, index) =>
          SystemInfoTableRow.slice(index * columnSize, (index + 1) * columnSize)
      );
  return (
    <>
      <div className="card border-2 p-2">
        <Table className="align-middle mb-0">
          <tbody>
            {groupedRows.length === 0 ? (
              <tr>
                <td colSpan={columnSize * 2} className="text-center">
                  <span>
                    <h4>No device Information Found</h4>
                  </span>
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
      </div>
    </>
  );
}

export default Flowregexstats;