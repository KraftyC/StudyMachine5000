import { Button, Modal } from "react-bootstrap";

export default function RationaleModal(props) {

  return (
    <Modal { ...props } backdrop="static" data-bs-theme="dark" centered className="rationale-modal">
      <Modal.Header closeButton>
        <Modal.Title className="fw-bold">Rationale</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="text-center fs-6">{props.rationale}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={props.onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
}