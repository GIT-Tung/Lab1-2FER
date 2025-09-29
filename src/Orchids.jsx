import ListOfOrchids from "./ListOfOrchids";
import OrchidCard from './OrchidCard';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';

function Orchids() {
    const [showModal, setShowModal] = useState(false);
    const [selectedOrchid, setSelectedOrchid] = useState(null);

    const handleDetail = (orchid) => {
        setSelectedOrchid(orchid);
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setSelectedOrchid(null);
    };

    const rows = [];
    for (let i = 0; i < ListOfOrchids.length; i += 3) {
        rows.push(ListOfOrchids.slice(i, i + 3));
    }

    return (
        <div>
            {rows.map((row, idx) => (
                <Row key={idx} className="mb-4">
                    {row.map(orchid => (
                        <Col md={4} key={orchid.id}>
                            <OrchidCard orchid={orchid} onDetail={handleDetail} />
                        </Col>
                    ))}
                </Row>
            ))}

            <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Orchid Detail</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedOrchid && (
                        <div style={{textAlign: 'center'}}>
                            <img src={selectedOrchid.image} alt={selectedOrchid.name} style={{maxWidth: '100%', maxHeight: '200px', borderRadius: '10px', marginBottom: '16px'}} />
                            <h4>{selectedOrchid.name}</h4>
                            <p><strong>Rating:</strong> {selectedOrchid.rating}</p>
                            <p><strong>Origin:</strong> {selectedOrchid.origin}</p>
                            <p><strong>Color:</strong> {selectedOrchid.color}</p>
                            <p><strong>Category:</strong> {selectedOrchid.category}</p>
                            {selectedOrchid.isSpecial && <p style={{color: 'red'}}><strong>Special Orchid</strong></p>}
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default Orchids;
