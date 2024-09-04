import React, { useState, useEffect } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getInterfacesStatData } from "../../../../store/AdvancedPacketBroker/action";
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



function InterfaceStats(props) {

    document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "PM-NMS" + " | SFLOW Information";
      const sysInfo = {};
      const dispatch = useDispatch();
      const deviceIpAddress = useParams().id;
      const deviceosVersion = useParams().osVersion;

      const sflowStat = useSelector(
        (state) => state.AdvancedPP_reducer.pro_getinterfacestat
      );
      useEffect(() => {
        dispatch(getInterfacesStatData(deviceIpAddress));
      }, [dispatch]);

    const sflowstats = {
        "C1": {
            "package_sequence": 3572,
            "package_sequence_counter": 3572,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 3572,
            "sflow_flow_sample_send": 0
        },
        "C2": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X1": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X10": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X11": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X12": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X2": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X3": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X4": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X5": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X6": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X7": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X8": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        },
        "X9": {
            "package_sequence": 0,
            "package_sequence_counter": 0,
            "package_sequence_flow": 0,
            "sflow_append_queue_failed": 0,
            "sflow_buffer_create": 0,
            "sflow_buffer_delete": 0,
            "sflow_counters_sample_send": 0,
            "sflow_flow_sample_send": 0
        }
    }
    const sflowinterfaceinfo = (sflowStat != undefined) ? Object.fromEntries(
        Object.entries(sflowStat).filter(([key]) => key === 'Interface Id')
      ) : {}

    var sflowstatsfields = ``;
    var sflowstatsvalues = ``;
    sflowinterfaceinfo['Interface Id'] != undefined ?
        Object.entries(sflowinterfaceinfo['Interface Id']).map((item,index)=>{
    
            if(index == 0){
        sflowstatsfields += `<td align="center">S.NO</td>`
        sflowstatsfields += `<td align="center">Interface Name 111</td>`
        Object.keys(item[1]).map((keys,indexval)=>{
            sflowstatsfields += `<td align="center">${keys}</td>`           
            
        })
        
        sflowstatsfields += `<td align="center">Action</td>`
    }
    }):<></>

    Object.entries(sflowstats).length >= 0 ?
        Object.entries(sflowstats).map((item,index)=>{
        sflowstatsvalues += `<tr key=`+index+`><td align="center">${index}</td>`
        sflowstatsvalues += `<td align="center">${item[0]}</td>`
        Object.keys(item[1]).map((keys,indexval)=>{
            sflowstatsvalues += `<td align="center">${item[1][keys]}</td>`
        })
        sflowstatsvalues += `<td align="center">Edit</td></tr>`
    }):<></>




    function isObject(value) {
      return value !== null && typeof value === 'object';
    }
    var sflowconfigfields = ``;
    var sflowconfigvalues = ``;
    sflowinterfaceinfo['Interface Id'] != undefined ?
        Object.entries(sflowinterfaceinfo['Interface Id']).map((item,index)=>{
    
            if(index == 0){
        sflowconfigfields += `<td align="center" class="textwrap">S.NO</td>`
        sflowconfigfields += `<td align="center" class="textwrap">Interface Name</td>`
        Object.keys(item[1]).map((keys,indexval)=>{
          if(isObject(item[1][keys])){
            console.log("yes")
            sflowconfigfields += `<td align="center" class="textwrap" style="text-align:center !important;">${keys}<table><tr>`  
            Object.keys(item[1][keys]).map((keysin,indexvalin)=>{
              console.log(keysin)
              sflowconfigfields += `<td align="center" class="textwrap p-2" style="    background: lightgray;width:300px;font-size:10px !important;text-wrap: nowrap !important;font-weight:300">${keysin}</td>`  
            })
            sflowconfigfields += `</tr></table></td>`  
           
          }else{
            console.log("no")     
            sflowconfigfields += `<td align="center" class="textwrap">${keys}</td>`       
          }        
          // sflowconfigfields += `<td align="center" class="textwrap">${keys}</td>` 
        })
    }
    }):<></>

    sflowinterfaceinfo['Interface Id'] != undefined ?
        Object.entries(sflowinterfaceinfo['Interface Id']).map((item,index)=>{
        sflowconfigvalues += `<tr key=`+index+`><td align="center">${index+1}</td>`
        sflowconfigvalues += `<td align="center">${item[0]}</td>`
        Object.keys(item[1]).map((keys,indexval)=>{
          if(isObject(item[1][keys])){
            console.log("yes")
            sflowconfigvalues += `<td align="center" class="textwrap"><table><tr>`  
            Object.keys(item[1][keys]).map((keysin,indexvalin)=>{
              console.log(keysin)
              sflowconfigvalues += `<td align="center" style="width:300px;font-size:initial;font-weight:initial">${item[1][keys][keysin]}</td>`  
            })
            sflowconfigvalues += `</tr></table></td>`  
           
          }else{
            console.log("no")     
            sflowconfigvalues += `<td align="center">${item[1][keys]}</td>`     
          } 
           
        })
        sflowconfigvalues += `</tr>`
    }):<></>



    return (
        <div>
              <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Interface Stats</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr dangerouslySetInnerHTML={{ __html: sflowconfigfields }} className="bgdarkgray">

                      </tr>
                    </thead>

                    {sflowinterfaceinfo.length <= 0 ? (
                      <>
                        <div className="col-12 text-center">
                          <div className="col-12 text-center">
                            <Loader />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <tbody  dangerouslySetInnerHTML={{ __html: sflowconfigvalues }}>
                        </tbody>
                      </>
                    )}
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
        </div>
    );
}

export default InterfaceStats;