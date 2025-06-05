import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";

const CommonModal = ({
  isOpen,
  toggle,
  title = "Modal",
  children,
  footer = false,
  footerButtons = [],
  backdrop = "static",
  size = "lg", // default to 'lg'
  style = {}, // allow custom width or styling
}) => {
  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      backdrop={backdrop}
      centered
      size={size}
      style={style}
    >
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
