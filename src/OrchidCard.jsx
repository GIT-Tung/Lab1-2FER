import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

function OrchidCard({ orchid, onDetail }) {
  return (
    <Card className="flowers">
      <Card.Img className="flowers-img" variant="top" src={orchid.image} alt={orchid.name} />
      <Card.Body className="flowers-info">
        <Card.Title>{orchid.name}</Card.Title>
        <Card.Text>
          <p>Rating: {orchid.rating}</p>
          <p>Origin: {orchid.origin}</p>
          <p>Color: {orchid.color}</p>
          <p>Category: {orchid.category}</p>
          {orchid.isSpecial && <p style={{color: 'red'}}>Special Orchid</p>}
        </Card.Text>
        <Button variant="info" onClick={() => onDetail(orchid)} style={{marginTop: '10px'}}>Detail</Button>
      </Card.Body>
    </Card>
  );
}

export default OrchidCard;
