// In XLModal.js
import React, { useState } from 'react';
import { useFormik } from "formik";
import { CardTitle, Modal, CardText,Row,Col, Button, Card, CardBody, CardHeader, CardLink } from "reactstrap";

const ActionCreate = () => {
  const [showq, setShowq] = useState(false);

  const handleCloseq = () => setShowq(false);
  const handleShowq = () => setShowq(true);

  const createNewAction = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,
    initialValues: {
    },
    onSubmit: async (values) => {
      console.log(values)
      return;
      // var ruleid = String(values.rule_ids)
      // delete values.rule_ids;
      // const requestParams = {
      //   "deviceId": deviceIpAddress,
      //   "isUpdate": true,
      //   "Interface Id": {
      //     interface_id: values
      //   }
      // }

      // requestParams['Interface Id'][props.goldstonemodalProps?.name] = requestParams['Interface Id']['interface_id']
      // delete requestParams['Interface Id']['interface_id'];

      // dispatch(setInterfacesConfigData(requestParams))
    },
  });
  return (
    <>
      <Button variant="primary" onClick={()=>handleShowq}>
        Launch XL Modal
      </Button>

      <Modal show={showq} onHide={handleCloseq} size="xl">
        
        <form
            className="tablelist-form"
            onSubmit={(e) => {
              e.preventDefault();
              createNewAction.handleSubmit();
              return false;
            }}
            action="#"
          >
            <Modal.Header closeButton>
              <Modal.Title><label className="form-label fw-bold badge fs-4 bg-info">
                <span>1234</span>
              </label></Modal.Title>
            </Modal.Header>
              <Modal.Body>


                <Row>
                  <Col md="12">
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Alias
                      </label>
                      <input
                        type="text"
                        id="Alias"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: name"
                        
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="Admin Status" className="form-label" style={{ marginBottom: '0px' }}>
                        Admin Status
                      </label>
                      <input
                        type="text"
                        id="Admin Status"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: "
                      />

                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Interface Type
                      </label>
                      <input
                        type="text"
                        id="Interface Type"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: normal"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Mac
                      </label>
                      <input
                        type="text"
                        id="Mac"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 00:00:00:00:00:00"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ipv4 Addr
                      </label>
                      <input
                        type="text"
                        id="Ipv4 Addr"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 1.1.1.1"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ipv6 Addr
                      </label>
                      <input
                        type="text"
                        id="Ipv6 Addr"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 2001:0db8:85a3:0000:0000:8a2e:0370:7334"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ipv4 Gateway
                      </label>
                      <input
                        type="text"
                        id="Ipv4 Gateway"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 20.4.5.6"
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Ipv6 Gateway
                      </label>
                      <input
                        type="text"
                        id="Ipv6 Gateway"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 2001:0db8:85a3:0000:0000:8a2e:0370:73"
                      />
                    </div>
                    
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Port List
                      </label>
                      <input
                        type="text"
                        id="Port List"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder='Ex: 23,54'
                      />
                    </div>
                    <div className="mb-1 with-30 ml-1">
                      <label htmlFor="username" className="form-label" style={{ marginBottom: '0px' }}>
                        Port Id
                      </label>
                      <input
                        type="number"
                        id="Port Id"
                        className="form-control  form-control-sm"
                        onChange={createNewAction.handleChange}
                        onBlur={createNewAction.handleBlur}
                        placeholder="Ex: 23"
                      />
                    </div>
                    </Col>
                
                </Row>


       
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseq}>
            Close
          </Button>
          <Button variant="primary" onClick={handleCloseq}>
            Save Changes
          </Button>
        </Modal.Footer>
        </form>
      </Modal>
   
    </>
  );
};

export default ActionCreate; // Ensure you're using default export
