import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Error from 'next/error';
import { Row, Col, Card, Pagination } from 'react-bootstrap';
import ArtworkCard from '@/components/ArtworkCard'; // Adjust the path if needed
import validObjectIDList from '../../../public/data/validObjectIDList.json';

const PER_PAGE = 12;

export default function Artwork() {
  const [artworkList, setArtworkList] = useState();
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const finalQuery = router.asPath.split('?')[1];

  function previousPage() {
    if (page > 1) setPage((old) => old - 1);
  }

  function nextPage() {
    if (page < artworkList?.length) setPage((old) => old + 1);
  }

  useEffect(() => {
    const fetchArtwork = async () => {
      const res = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/search?${finalQuery}`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();      
      const filteredResults = validObjectIDList.objectIDs.filter(x => data.objectIDs?.includes(x));

      let results = [];
      const PER_PAGE = 12; 
      for (let i = 0; i < filteredResults.length; i += PER_PAGE) {
        const chunk = filteredResults.slice(i, i + PER_PAGE);
        results.push(chunk);
      }

      setArtworkList(results);
      setLoading(false);
    };

    fetchArtwork();
  }, []);

  //if (error) return <Error statusCode={404} />;
  if (!artworkList) return null;
  if (loading) {
    return <div>Loading...</div>;
  }
  
  return (
    <>
      <Row className="gy-4">
        {artworkList.length > 0 ? (
          artworkList[page - 1].map((currentObjectID) => (
            <Col lg={3} key={currentObjectID}>
              <ArtworkCard objectID={currentObjectID} />
            </Col>
          ))
        ) : (
          <Col>
            <Card>
              <Card.Body>
                <h4>Nothing Here</h4>
                <p>Try searching for something else.</p>
              </Card.Body>
            </Card>
          </Col>
        )}
      </Row>

      {artworkList.length > 0 && (
        <Row className="mt-4">
          <Col>
            <Pagination>
              <Pagination.Prev onClick={previousPage} />
              <Pagination.Item active>{page}</Pagination.Item>
              <Pagination.Next onClick={nextPage} />
            </Pagination>
          </Col>
        </Row>
      )}
    </>
  );
}
