import React, { useRef, useEffect, useCallback, useState } from "react";
import "../XConnect/App.css";
import { Button, Container, Row, Col } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import { Tabs, Tab } from "react-bootstrap";
import FilterPopup from "../XConnect/Filter-Popup";
import MapRulesconfig from "./MapRulesconfig";
import GoldstoneinterfaceCofig from "../../Routing/Interface/goldstoneinterfaceCofig.modal";

export function Modals({
  showModal,
  setShowModal,
  modalProps,
  configuringMap,
  configuringRule,
  goldstonemodalProps}) {
    
  const modalRef = useRef();

  const closeModal = (e) => {
    // if (modalRef.current === e.target) {
    setShowModal(false);
    // }
  };

  const keyPress = useCallback(
    (e) => {
      if (e.key === "Escape" && showModal) {
        setShowModal(false);
        console.log("I pressed");
      }
    },
    [setShowModal, showModal]
  );

  useEffect(() => {
    document.addEventListener("keydown", keyPress);
    return () => document.removeEventListener("keydown", keyPress);
  }, [keyPress]);
  const [key, setKey] = useState("general");

  return (
    <>
      {(() => {
        switch (modalProps.section) {
          case "goldstone":
            return (
                    <GoldstoneinterfaceCofig showModal={showModal} setShowModal={setShowModal} goldstonemodalProps = {goldstonemodalProps}/>
            );
          case "sonic":
            return (
              <Modal
                show={showModal}
                onHide={closeModal}
                dialogClassName="modal-90w"
                size="xl"
                fullscreen="true"
              >
                <Modal.Header closeButton>
                  <Modal.Title>{modalProps.section} Device Configuration</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Modal.Body>
                    <FilterPopup sectionName={modalProps.section} />
                  </Modal.Body>
                </Modal.Body>
              </Modal>
            );
          case "dynamicFilter":
            return (
              <Modal show={showModal} onHide={closeModal}>
                <Modal.Header closeButton>
                  <Modal.Title>Dynamic Filter</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Tabs
                    id="controlled-tab-example"
                    activeKey={key}
                    onSelect={(k) => {
                      setKey(k);
                    }}
                    className="mb-3"
                  >
                    <Tab eventKey="general" title="General">
                      <FilterPopup
                        sectionName={"general"}
                        configuringMap={(e) => configuringMap(e)}
                      />
                    </Tab>
                    <Tab eventKey="filterCriteria" title="Filter Criteria">
                      <FilterPopup
                        sectionName={"filterCriteria"}
                        configuringRule={(e) => configuringRule(e)}
                      />
                    </Tab>
                  </Tabs>
                </Modal.Body>
              </Modal>
            );
          case "xConnect":
            return (
              <Modal show={showModal} onHide={closeModal}>
                <Modal.Header closeButton>
                  <Modal.Title>{modalProps.section}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <FilterPopup sectionName={modalProps.section} configuringMap={(e) => configuringMap(e)} />
                </Modal.Body>
              </Modal>
            );
          default:
            return (
              <Modal show={showModal} onHide={closeModal}>
                <Modal.Header closeButton>
                  <Modal.Title>{modalProps.section}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <FilterPopup sectionName="dynamicFilter" />
                </Modal.Body>
              </Modal>
            );
        }
      })()}
    </>
  );
}
