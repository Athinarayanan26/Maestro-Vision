import { useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import { FaFlag, FaServer } from 'react-icons/fa';
import { BsCheckCircle } from "react-icons/bs";
import { CgArrowLongRightL } from "react-icons/cg";
import "../DeviceManagement/App.css";
import newtworkTap from '../../assets/images/nw-taps.png'

const handleStyle = { left: 10 };

function ParentChildGroupNode({ data, position, isConnectable }) {
    console.log(position, data);
    const onChange = useCallback((evt) => {
        console.log(evt.target.value);
    }, []);

    return (

        <div className="w-100 custom-node-background">
            <h2>{data.label}</h2>
        </div>
    );
}

export default ParentChildGroupNode;
