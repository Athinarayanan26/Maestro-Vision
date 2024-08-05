import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import axios from "axios";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { getRuleStatData } from "../../../../../../store/actions";
import { useSelector, useDispatch } from "react-redux";
import { CustomDataLabel} from "../../../../../Charts/BarCharts";
import {ColumnWithLable,BasicColumn,StackedColumn,BasicColumn2} from "../../../../../Charts/ColumnCharts";
import { UncontrolledTooltip } from "reactstrap";
const HorizontalBarChart = (props) => {
  const { EditMap, deviceId , cardHeaderTab} = useAdvancedPacketBroker();
  const dispatch = useDispatch();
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
    if ( cardHeaderTab === "3" ) {
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap?.mapId,
          count: statnumber,
        })
      );
    }
  
  }, [dispatch, cardHeaderTab]);
  const handleModeChange = (event) => {
    const newMode = event.target.value;
    setStatus(newMode);
    if (newMode === "select") {
      //setRuleIdsInput("");
    } else if (newMode === "search") {
      //setTopN(5);
    }
  };
  var sortedruleidlist = [];
  const applystatgraph = (data) => {
    if (status === "select") {
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap?.mapId,
          count: statnumber,
        })
      );
    } else {
      const ruleidlist =
        statid.trim() !== "" ? statid.split(",").map(Number) : [];
      sortedruleidlist = ruleidlist.sort(function (a, b) {
        return a - b;
      });
      dispatch(
        getRuleStatData({
          deviceId: deviceId,
          mapId: EditMap?.mapId,
          ruleList: sortedruleidlist,
        })
      );
    }
  };
  useEffect(() => {
    if ( cardHeaderTab === "3" ) {
      const fetchData = () => {
        if (status === "select") {
          dispatch(
            getRuleStatData({
              deviceId: deviceId,
              mapId: EditMap?.mapId,
              count: statnumber,
            })
          );
        } else {
          const tempidlist =
            statid.trim() !== "" ? statid.split(",").map(Number) : [];
          sortedruleidlist = tempidlist.sort(function (a, b) {
            return a - b;
          });
          dispatch(
            getRuleStatData({
              deviceId: deviceId,
              mapId: EditMap?.mapId,
              ruleList: tempidlist,
            })
          );
        }
      };
      fetchData();
      if (EditMap?.mapId) {
        const intervalId = setInterval(fetchData, 30000); 
        return () => {
          clearInterval(intervalId);
        };
      }
    }
  }, [status, statnumber, statid, deviceId, EditMap?.mapId]);

  const statData = [];
  const statLabel = [];
  if (maprulestats != undefined) {
    Object.values(maprulestats).map((values, index) => {
      statData.push(parseInt(values.counters));
      statLabel.push("Rule " + values.ruleId);
    });
  }
  // *************************************
  return (
    <>
      <div className="row">
        {/* <div className="row">
          <div
            className="option-container"
            style={{ textAlign: "center", marginTop: "8px" }}
          >
            <div className="option">
              <label className="option-label">Select Options:</label>
            </div>
          </div>
        </div> */}
        <div className="row">
          <div className="option" style={{display:'flex'}}>
            <label className="radio-label">
              <input
              
              id="numberoftoprules"
                type="radio"
                value="select"
                checked={status === "select"}
                onChange={handleModeChange}
              />
              
              <UncontrolledTooltip placement="bottom" target="numberoftoprules">
          Enter number of top rules
          </UncontrolledTooltip>
              <input
                name="select"
                type="number"
                value={statnumber}
                placeholder="Enter Count"
                min="1"
                style={{ maxWidth: "160px" }}
                className="form-control"
                onInput={(event) => setStatnumber(event.target.value)}
                disabled={status === "search"} // Disable if mode is 'search'
              />
            </label>&nbsp;&nbsp;&nbsp;
            <label className="radio-label">
              <input
              id="ruleidsepbycomma"
                type="radio"
                value="search"
                checked={status === "search"}
                onChange={handleModeChange}
              />
               <UncontrolledTooltip placement="bottom" target="ruleidsepbycomma">
               Enter Rule id separate by ( , )
          </UncontrolledTooltip>
              <input
                name="search"
                type="text"
                value={statid}
                style={{ maxWidth: "160px" }}
                placeholder="Enter Rule id separate by ( , )"
                className="form-control"
                onInput={(event) => setStatId(event.target.value)}
                disabled={status === "select"} // Disable if mode is 'select'
              />
            </label>
            <button
          style={{marginLeft:"5px",width:'70px',height:'38px',padding:'8px'}}
            className="btn btn-success create-map-btn"
            onClick={applystatgraph}
          >
            Apply
          </button>
          </div>
        </div>
        {/* <div className="row">
          <div className="option">
            <label className="radio-label">
              <input
                type="radio"
                value="search"
                checked={status === "search"}
                onChange={handleModeChange}
              />
              <input
                name="search"
                type="text"
                value={statid}
                style={{ maxWidth: "100px" }}
                placeholder="Enter Rule id separate by ( , )"
                className="form-control"
                onInput={(event) => setStatId(event.target.value)}
                disabled={status === "select"} // Disable if mode is 'select'
              />
            </label>
          </div>
        </div> */}
        {/* <div className="col-10">
          <button
          style={{marginLeft:"15px"}}
            className="btn btn-success create-map-btn w-100 "
            onClick={applystatgraph}
          >
            Apply
          </button>
        </div> */}
      </div>
      <div className="d-flex justify-content-center">
        {mode === "select" ? (
          <span className="radio-label" style={{ marginRight: "10px",width:'600px' }}>
            <p style={{fontSize:'14px'}}>Top {isNaN(statnumber) ? "" : statnumber} Active Flows</p>
          </span>
        ) : mode === "search" ? (
          <span className="radio-label" style={{ marginRight: "10px",width:'600px' }}>
            <b>Stats of Specified Rules</b>
          </span>
        ) : null}
      </div>
      {/* <div className='col'>
        <div className="input-section">{renderInput()}</div></div> */}
      <div className="chart-container" style={{width:'100%'}}>
        {/* <CustomDataLabel
          data={statData}
          label={statLabel}
          dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
        /> */}
        <BasicColumn2 data={statData}
          label={statLabel} dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'/>
      </div>
    </>
  );
};

export default HorizontalBarChart;
