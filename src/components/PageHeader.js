import React from 'react';
import { Card } from 'react-bootstrap';

export default function PageHeader({ text }) {
  return (
    <>
      <Card>
        <Card.Body className='bg-light fw-bold'>
          {text}
        </Card.Body>
      </Card>
      <br />
    </>
  )
}

