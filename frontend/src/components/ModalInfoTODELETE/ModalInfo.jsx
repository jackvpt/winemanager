/* eslint-disable react/prop-types */
import Modal from "react-modal"
import "./modalInfo.scss"

Modal.setAppElement("#root")

export default function ModalInfo({ isOpen, closeModal, message }) {
  return (
    <Modal className="modal-overlay"
      isOpen={isOpen}
      onRequestClose={closeModal}
      style={{
        content: {
          top: "50%",
          left: "50%",
          right: "auto",
          bottom: "auto",
          transform: "translate(-50%, -50%)",
        },
      }}
    >
      <button onClick={closeModal} style={{ float: "right" }}>
        &times;
      </button>
      <p>{message}</p>
      <button onClick={closeModal}>OK</button>
    </Modal>
  )
}
