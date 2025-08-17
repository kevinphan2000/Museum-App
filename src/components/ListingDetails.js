import React from 'react'
import { Container, Col, Row } from 'react-bootstrap'


export default function ListingDetails({ listing })  {
  if (!listing) {
    return null;
  }
  const {
    images,
    neighborhood_overview,
    price,
    room_type,
    bed_type,
    beds,
    review_scores,
    number_reviews,
  } = listing;

  return (
    <Container className='mt-4'>
      <Row>
        <Col lg>
          <img
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/600x400?text=Photo+Not+Available';
            }}
            className="img-fluid w-100"
            src={listing.images?.picture_url}
            alt="Listing Image"
          />
          <br />
          <br />
        </Col>

        <Col lg>
          {neighborhood_overview && (
            <>
              {neighborhood_overview}
              <br />
              <br />
            </>
          )}
          <strong>ID:</strong> {listing._id}<br />
          <strong>Price:</strong> ${parseFloat(listing.price).toFixed(2)}<br />
          <strong>Room:</strong> {listing.room_type}<br />
          <strong>Bed:</strong> {listing.bed_type} ({listing.beds})<br />
          <br />
          <strong>Rating:</strong>{' '}
          {review_scores?.review_scores_rating
            ? `${review_scores.review_scores_rating}/100 (${listing.number_reviews} Reviews)`
            : 'Not Rated'}
          <br />
          <br />
          <br />
        </Col>
      </Row>
    </Container>
  )

}

