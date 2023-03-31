import { useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import { FaFlag, FaServer } from 'react-icons/fa';
import { BsCheckCircle } from "react-icons/bs";
import { CgArrowLongRightL } from "react-icons/cg";
import "./App.css";
import newtworkTap from '../../assets/images/nw-taps.png'

const handleStyle = { left: 10 };

function TextUpdaterNode({ data, isConnectable }) {
    const onChange = useCallback((evt) => {
        console.log(evt.target.value);
    }, []);

    return (

<<<<<<< HEAD
        <div className="container border border-dark w-100 rounded-3 custom-node-background d-flex justify-content-between p-2">
=======
        <div className="container border  border-dark rounded-3 w-100 custom-node-background d-flex justify-content-between p-2">
            
>>>>>>> a027cb88f2963c007412129af8968f9e85facb82
            <Handle type="target" position={Position.Left} isConnectable={isConnectable} />
            <Handle type="source" position={Position.Right} isConnectable={isConnectable} />
            <div className="row">
                <div className="col d-flex flex-column justify-content-around">
                    <FaFlag />
                    <FaServer />
                </div>
                <div className="col d-flex align-items-center">
                    <span htmlFor="text">{data.label}</span>
                </div>
                <div className="col d-flex align-items-center flex-column justify-content-start">
                    <BsCheckCircle />
                    <img src={newtworkTap} width={90} height={50} />
                </div>
                <div className="col d-flex flex-column align-items-center">
                    <CgArrowLongRightL />
                    {data.size}
                </div>
            </div>
        </div>
    );
}

export default TextUpdaterNode;
