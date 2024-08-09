import React, { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { rebootDevice } from '../../store/actions';
const RebootModal = ({ rebootingDevice, onClose }) => {
    const dispatch = useDispatch();
    const [configSave, setConfigSave] = useState(false);

    const handleReboot = useCallback(() => {
        dispatch(
            rebootDevice({
                configsave: configSave ? "true" : "false", // Use the configSave state
                deviceId: rebootingDevice
            })
        );
        onClose();
    }, [dispatch, onClose, rebootingDevice, configSave]);


    const handleCancel = useCallback(() => {
        onClose();
    }, [onClose]);

    return (
        <div className="modal" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-lg" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Reboot Device</h5>
                        <span aria-hidden="true" style={{ fontSize: "25px", cursor: "pointer" }} onClick={onClose}>&times;</span>
                    </div>
                    <div className="modal-body">
                        <div className="confirmation-content">
                            <h3 className="confirmation-question">Are you sure you want to reboot this Sonic device?  </h3>
                            <p className="confirmation-note">
                                <span className="warning-text">
                                    <h6 className='text-warning'><b>Warning: This action will restart the device</b></h6>
                                </span>
                            </p>
                        </div>
                    </div>

                    <div className="modal-footer">
                        {/* <div className="form-check">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="flexCheckChecked"
                                checked={configSave}
                                onChange={() => setConfigSave(!configSave)}
                            />
                            <label className="form-check-label" for="flexCheckChecked" style={{ paddingLeft: '10px' }}>
                                Save Config
                            </label>
                        </div> */}

                        <button type="button" className="btn btn-success" onClick={handleReboot}>
                            Reboot
                        </button>
                        <button type="button" className="btn btn-light" data-dismiss="modal" onClick={handleCancel}>
                            Cancel
                        </button>



                    </div>
                </div>
            </div>
        </div>

    );
};

export default RebootModal;
