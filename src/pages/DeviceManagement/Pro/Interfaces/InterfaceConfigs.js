
import React, { useState, useEffect } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getInterfacesConfigData } from "../../../../store/AdvancedPacketBroker/action";
import {
    Button,
    Card,
    CardBody,
    CardHeader,
    Col,
    Container,
    Row,
    Table,
    UncontrolledTooltip,
  } from "reactstrap";



function InterfaceConfigs(props) {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | SFLOW Information";
      const sysInfo = {};
      const dispatch = useDispatch();
      const deviceIpAddress = useParams().id;
      const deviceosVersion = useParams().osVersion;

      const sflowconfig = useSelector(
        (state) => state.AdvancedPP_reducer.pro_getinterfaceconfig
      );
      useEffect(() => {
        dispatch(getInterfacesConfigData(deviceIpAddress));
      }, [dispatch]);

  const capitalizeAndSplit = (str) => {
    const words = str.split(/(?=[A-Z])/);
    return words
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  function isObject(value) {
    return value !== null && typeof value === 'object';
  }

    var sflowstatsfields = ``;
    var sflowstatsvalues = ``;
    const sflowinterfaceinfo = (sflowconfig != undefined) ? Object.fromEntries(
      Object.entries(sflowconfig).filter(([key]) => key === 'Interface Id')
    ) : {}

    console.log(sflowinterfaceinfo)
    sflowinterfaceinfo['Interface Id'] != undefined ?
        Object.entries(sflowinterfaceinfo['Interface Id']).map((item,index)=>{
    
            if(index == 0){
        sflowstatsfields += `<td align="center" class="textwrap">S.NO</td>`
        sflowstatsfields += `<td align="center" class="textwrap">Interface Name</td>`
        Object.keys(item[1]).map((keys,indexval)=>{
            //sflowstatsfields += `<td align="center" class="textwrap">${keys}</td>`      
            if(isObject(item[1][keys])){
              console.log("yes")
              sflowstatsfields += `<td align="center" class="textwrap" style="text-align:center !important;">${keys}<table><tr>`  
              Object.keys(item[1][keys]).map((keysin,indexvalin)=>{
                console.log(keysin)
                sflowstatsfields += `<td align="center" class="textwrap p-2" style="    background: lightgray;width:300px;font-size:10px !important;text-wrap: nowrap !important;font-weight:300">${keysin}</td>`  
              })
              sflowstatsfields += `</tr></table></td>`  
             
            }else{
              console.log("no")     
              sflowstatsfields += `<td align="center" class="textwrap">${keys}</td>`       
            }       
            
        })
        
        sflowstatsfields += `<td align="center">Action</td>`
    }
    }):<></>
    sflowinterfaceinfo['Interface Id']  != undefined ?
        Object.entries(sflowinterfaceinfo['Interface Id']).map((item,index)=>{
        sflowstatsvalues += `<tr key=`+index+`><td align="center">${index+1}</td>`
        sflowstatsvalues += `<td align="center">${item[0]}</td>`
        Object.keys(item[1]).map((keys,indexval)=>{
            //sflowstatsvalues += `<td align="center">${item[1][keys]}</td>`
            if(isObject(item[1][keys])){
              console.log("yes")
              sflowstatsvalues += `<td align="center" class="textwrap"><table><tr>`  
              Object.keys(item[1][keys]).map((keysin,indexvalin)=>{
                console.log(keysin)
                sflowstatsvalues += `<td align="center" style="width:300px;font-size:initial;font-weight:initial">${item[1][keys][keysin]}</td>`  
              })
              sflowstatsvalues += `</tr></table></td>`  
             
            }else{
              console.log("no")     
              sflowstatsvalues += `<td align="center">${item[1][keys]}</td>`     
            } 
        })
        sflowstatsvalues += `<td align="center">Edit</td></tr>`
    }):<></>



    const devicesystemdata = sflowconfig != undefined ? Object.fromEntries(
      Object.entries(sflowconfig).filter(([key]) => key !== 'Interface Id')
    ) : {}

    let SystemInfoTableRow;
    SystemInfoTableRow =
      devicesystemdata 
        ? Object.entries(devicesystemdata).map(([key, value]) => ({
            label: capitalizeAndSplit(key).replace(/_/g, ' '),
            value,
          }))
        : [];
  
    const columnSize = 3;
    const groupedRows = Array?.from(
      { length: Math.ceil(SystemInfoTableRow?.length / columnSize) },
      (_, index) =>
        SystemInfoTableRow?.slice(index * columnSize, (index + 1) * columnSize)
    );


    return (
        <div>
              <Col lg={12}>
                <Card className="">
                  <CardHeader>
                  <h4 className="card-title mb-0">Interface Information</h4>
                <div style={{ marginLeft: "auto" }}>
                  <button
                    type="button"
                    className="btn btn-success btn-icon waves-effect waves-light layout-rightside-btn"
                    style={{
                      width: "auto",
                      minWidth: "50px",
                    }}
                    id="clearstats"
                    // onClick={() =>
                    //   dispatch(deleteDeviceStatsInfoAction(deviceIpAddress))
                    // }
                  >
                    Edit
                  </button>

                  <UncontrolledTooltip placement="bottom" target="refreshstats">
                    Refresh Stats
                  </UncontrolledTooltip>
                  <UncontrolledTooltip placement="bottom" target="clearstats">
                    Clear Traffic Stats
                  </UncontrolledTooltip>
                </div>
                  </CardHeader>
                  <CardBody>
                    <Table className="align-middle table-nowrap mb-0">
                      <>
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
                      </>
                    </Table>
                  </CardBody>
                </Card>
              </Col>
              <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Interface Configuration</h4>
                <div style={{ marginLeft: "auto" }}>
                  {/* <button
                    type="button"
                    className="btn btn-danger btn-icon waves-effect waves-light layout-rightside-btn"
                    style={{
                      width: "auto",
                      minWidth: "100px",
                      marginRight: "10px",
                    }}
                    id="clearstats"
                    onClick={() =>
                      dispatch(deleteDeviceStatsInfoAction(deviceIpAddress))
                    }
                  >
                    Clear Stats
                  </button> */}
                  <button
                    type="button"
                    className="btn btn-success btn-icon waves-effect waves-light layout-rightside-btn"
                    id="refreshstats"
                    // onClick={() =>
                    //   dispatch(getDeviceStatsInfoAction(deviceIpAddress))
                    // }
                  >
                    <i className="ri-refresh-line"></i>
                  </button>

                  <UncontrolledTooltip placement="bottom" target="refreshstats">
                    Refresh Stats
                  </UncontrolledTooltip>
                  <UncontrolledTooltip placement="bottom" target="clearstats">
                    Clear Traffic Stats
                  </UncontrolledTooltip>
                </div>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr dangerouslySetInnerHTML={{ __html: sflowstatsfields }}  className="bgdarkgray">

                      </tr>
                    </thead>
<tbody  dangerouslySetInnerHTML={{ __html: sflowstatsvalues }}>

</tbody>
                    
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
        </div>
    );
}

export default InterfaceConfigs;