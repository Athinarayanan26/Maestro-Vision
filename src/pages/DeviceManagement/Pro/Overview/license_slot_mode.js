import React from "react";
import { useParams } from "react-router-dom";
import SystemMode from "./Systemmode";
import SystemSlot from "./SystemSlot";
import License from "../Interfaces/License/license";
import Sfcfg from "./sfcfg";
const SectionHeader = ({ title, style }) => (
    <div style={{ display: 'flex', alignItems: 'center', ...style, paddingLeft: "10px", paddingRight: "10px" }}>
        <h5 style={{ marginRight: '10px' }}>{title}</h5>
        <hr style={{ border: "none", borderTop: "1px dotted #000", flexGrow: 1 }} />
    </div>
);

const License_slot_mode = () => {
    document.title =
        "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
            ? "PM-NMS"
            : "PM-NMS" + " | Overview";
    return (
        <div>
            <div className="row mt-1">
                <div className="col-md-6">
                    <SectionHeader title="System Mode" style={{ marginBottom: '20px' }} />
                    <SystemMode />
                </div>
                <div className="col-md-6">
                    <SectionHeader title="System Slot" style={{ marginBottom: '20px' }} />
                    <SystemSlot />
                </div>
                <div className="col-md-12"> 
                    <SectionHeader title="System Configuration" style={{ marginBottom: '20px' }} />
                    <Sfcfg />
                </div>
                <div className="col-md-12"> 
                    <SectionHeader title="System License" style={{ marginBottom: '20px' }} />
                    <License />
                </div>
            </div>
        </div>
    );
};

export default License_slot_mode;