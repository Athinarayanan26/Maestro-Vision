import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";

const CommonModal = ({
  isOpen,
  toggle,
  title = "Modal",
  children,
  footer = false,
  footerButtons = [],
}) => {
  return (
    <Modal isOpen={isOpen} toggle={toggle} centered size="lg">
      <ModalHeader toggle={toggle}>{title}</ModalHeader>
      <ModalBody>{children}</ModalBody>
      {footer && (
        <ModalFooter>
          {footerButtons.length > 0 ? (
            footerButtons.map((btn, idx) => (
              <Button
                key={idx}
                color={btn.color || "primary"}
                onClick={btn.onClick}
                disabled={btn.disabled}
              >
                {btn.label}
              </Button>
            ))
          ) : (
            <Button color="secondary" onClick={toggle}>
              Close
            </Button>
          )}
        </ModalFooter>
      )}
    </Modal>
  );
};

export default CommonModal;
