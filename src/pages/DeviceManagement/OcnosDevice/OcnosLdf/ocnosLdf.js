import React, { useState } from 'react';
import OcnosLdfPeers from './ocnosLdfPeersTable';
import GlobalSettings from './ocnosLdfGlobalTable';
import OcnosLdfInterfaces from './ocnosLdfInterfacesTable';

const OcnosLdf = () => {
    const [showComponents, setShowComponents] = useState(false);

    const handleClick = () => {
        setShowComponents(true);
    };

    return (
        <>
            {!showComponents && (
                <div class="row">
                    <div class="col-12" style={{ height: '100%' }}>
                        <div class="card">
                            <div class="card text-center">
                                <div class="card-body">
                                    <h3>This Device does not have any instances</h3>
                                    <p>Click the button below to create a new instance.</p>
                                    <button
                                        type="button"
                                        class="btn btn-primary btn-sm"
                                        onClick={handleClick}
                                    >
                                        <i class="ri-lightbulb-line" /> Update Instance
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showComponents && (
                <>
                    <div className='row'>
                        <GlobalSettings />
                    </div>
                    <div className='row'>
                        <OcnosLdfPeers />
                    </div>
                    <div className='row'>
                        <OcnosLdfInterfaces />
                    </div>
                </>
            )}
        </>
    );
};

export default OcnosLdf;
