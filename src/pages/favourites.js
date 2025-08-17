import {useAtom} from 'jotai';
import { favouritesAtom } from '../../store';
import { Row, Col, Card } from 'react-bootstrap';
import ArtworkCardDetail from '../components/ArtworkCardDetail'; 
export default function Favourites() {
    const [favouritesList] = useAtom(favouritesAtom);
  
    return (
      <div>
        <h1>Favourites</h1>
        {favouritesList.length > 0 ? (
          <Row>
            {favouritesList.map((objectID) => (
              <Col lg={3} key={objectID}>
                <ArtworkCardDetail objectID={objectID} />
              </Col>
            ))}
          </Row>
        ) : (
          <Card>
            <Card.Body>Nothing Here. Try adding some new artwork to the list.</Card.Body>
          </Card>
        )}
      </div>
    );
  }