import { useRouter } from 'next/router';
import { Row, Col } from 'react-bootstrap';
import ArtworkCardDetail from '@/components/ArtworkCardDetail'; // Adjust the import path if needed

export default function ArtworkById() {
  const router = useRouter();
  const { objectID } = router.query;

  // While router.query may be undefined initially during pre-render
  if (!objectID) return null;

  return (
    <Row className="mt-4">
      <Col>
        <ArtworkCardDetail objectID={objectID} />
      </Col>
    </Row>
  );
}
