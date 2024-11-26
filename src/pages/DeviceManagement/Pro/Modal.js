import React from 'react';
//import './Modal.css'; // optional for styling

const Modal = ({ showModal, closeModal, children }) => {
  if (!showModal) return null; // Don't render the modal if showModal is false

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={closeModal}>X</button>
        {children} {/* Render any child content passed to the modal */}
      </div>
    </div>
  );
};

export default Modal;
