import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import axios from "axios";
import { ENVIRONMENT_URL } from "../../../helpers/url_helper";
import { useParams } from "react-router-dom";
import { getRuleStatData } from "../../../store/PacketProker/action";
import { useSelector, useDispatch } from "react-redux";
import { CustomDataLabel } from "../../Charts/BarCharts";
const HorizontalBarChart = (props) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [mode, setMode] = useState("select");
  const [topN, setTopN] = useState(5);
  const [ruleIdsInput, setRuleIdsInput] = useState("");
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  // set rule id

  const [status, setStatus] = useState("select");
  const [statnumber, setStatnumber] = useState(5);
  const [statid, setStatId] = useState("");

  const maprulestats = useSelector(
    (state) => state.PacketProker_reducer.maprulestats
  );
  useEffect(() => {
    dispatch(
      getRuleStatData({
        deviceId: deviceIpAddress,
        mapId: props.MapId,
        count: statnumber,
      })
    );
  }, [dispatch]);
  var sortedruleidlist = [];
  const applystatgraph = (data) => {
    const ruleidlist =
      statid.trim() !== "" ? statid.split(",").map(Number) : [];

    sortedruleidlist = ruleidlist.sort(function (a, b) {
      return a - b;
    });
    setStatnumber(sortedruleidlist);
    setStatId(statnumber);
    if (status === "search") {
      dispatch(
        getRuleStatData({
          deviceId: deviceIpAddress,
          mapId: props.MapId,
          count: statnumber,
        })
      );
    } else {
      dispatch(
        getRuleStatData({
          deviceId: deviceIpAddress,
          mapId: props.MapId,
          ruleList: sortedruleidlist,
        })
      );
    }
  };
  useEffect(() => {
    const fetchData = () => {
      console.log("set intervel");
      if (status === "search") {
        dispatch(
          getRuleStatData({
            deviceId: deviceIpAddress,
            mapId: props.MapId,
            count: statnumber,
          })
        );
      } else {
        dispatch(
          getRuleStatData({
            deviceId: deviceIpAddress,
            mapId: props.MapId,
            ruleList: sortedruleidlist,
          })
        );
      }
    };
    fetchData();
    const intervalId = setInterval(fetchData, 30000);
    return () => {
      clearInterval(intervalId);
    };
  }, [dispatch]);
  const handleModeChange = (event) => {
    const newMode = event.target.value;
    setMode(newMode);

    if (newMode === "select") {
      setRuleIdsInput("");
    } else if (newMode === "search") {
      setTopN(5);
    }
  };
  console.log("new data");
  console.log(maprulestats);
  const statData = [];
  const statLabel = [];
  if (maprulestats != undefined) {
    Object.values(maprulestats).map((values, index) => {
      console.log(index);
      console.log(values);
      statData.push(parseInt(values.counters));
      statLabel.push("Rule " + values.ruleId);
    });
  }
  // *************************************

  console.log("Rules statistics render ......");
  return (
    <>
      <div className="row">
        <div className="col-2">
          <div
            className="option-container"
            style={{ textAlign: "right", marginTop: "8px" }}
          >
            <div className="option">
              <label className="option-label">Select Options:</label>
            </div>
          </div>
        </div>
        <div className="col-3">
          <div className="option">
            <label className="radio-label">
              <input
                type="radio"
                value="select"
                checked={mode === "select"}
                onChange={handleModeChange}
              />
              <input
                type="number"
                value={statnumber}
                placeholder="Enter Count"
                min="1"
                style={{ maxWidth: "500px" }}
                className="form-control"
                onChange={(event) => setStatnumber(event.target.value)}
                disabled={mode === "search"} // Disable if mode is 'search'
              />
            </label>
          </div>
        </div>
        <div className="col-3">
          <div className="option">
            <label className="radio-label">
              <input
                type="radio"
                value="search"
                checked={mode === "search"}
                onChange={handleModeChange}
              />
              <input
                type="text"
                value={statid}
                style={{ maxWidth: "500px" }}
                placeholder="Enter Rule id separate by ( , )"
                className="form-control"
                onChange={(event) => setStatId(event.target.value)}
                disabled={mode === "select"} // Disable if mode is 'select'
              />
            </label>
          </div>
        </div>
        <div className="col-4">
          <button
            className="btn btn-success create-map-btn"
            style={{
              width: "auto",
              minWidth: "100px",
              marginRight: "10px",
            }}
            onClick={applystatgraph}
          >
            Apply
          </button>
        </div>
      </div>
      <div className="d-flex justify-content-center">
        {mode === "select" ? (
          <span className="radio-label" style={{ marginRight: "10px" }}>
            <b>Top {isNaN(topN) ? "" : topN} Active Flows</b>
          </span>
        ) : mode === "search" ? (
          <span className="radio-label" style={{ marginRight: "10px" }}>
            <b>Stats of Specified Rules</b>
          </span>
        ) : null}
      </div>
      {/* <div className='col'>
        <div className="input-section">{renderInput()}</div></div> */}
      <div className="chart-container">
        <CustomDataLabel
          data={statData}
          label={statLabel}
          dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
        />
      </div>
    </>
  );
};

export default HorizontalBarChart;
