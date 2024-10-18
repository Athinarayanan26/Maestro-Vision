import React from 'react';
import { Spinner } from 'reactstrap';

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Loadersm = (props) => {
    return (
        <React.Fragment>
            <div className="d-flex justify-content-center mx-2">
                Loading <Spinner  style={{marginLeft:'10px',width:'20px',height:'20px'}} color="success"> Loading... </Spinner>
            </div>
            {toast.error(props.error, { position: "top-right", hideProgressBar: false, progress: undefined, toastId: "" })}
        </React.Fragment>
    );
};

export default Loadersm;
