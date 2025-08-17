import React from 'react'
import Link from 'next/link'
import { Card } from 'react-bootstrap'
import ListingDetails from '@/components/ListingDetails'
import PageHeader from '@/components/PageHeader'



export async function getStaticProps() {
  const id = '9696653';
  const res = await fetch(`https://web-422-a1-plum.vercel.app/api/listings/${id}`);
  const data = await res.json();
  if (!data || !data._id) {
    return { notFound: true };
  }
  return {
    props: {
      listings: data,
    },
  };
}  
export default function about({ listings }) {
  return (
    <div className="container mt-4">
      <PageHeader text="About the Author: Kevin Phan" />
      <Card className="mb-4">
        <Card.Body>
          <p>The Metropolitan Museum of Art of New York City, colloquially "the Met", is the largest art museum in the Americas. Its permanent collection contains over two million works, divided among 17 curatorial departments. The main building at 1000 Fifth Avenue, along the Museum Mile on the eastern edge of Central Park on Manhattan's Upper East Side, is by area one of the world's largest art museums. A much smaller second location, The Cloisters at Fort Tryon Park in Upper Manhattan, contains an extensive collection of art, architecture, and artifacts from medieval Europe.

The Metropolitan Museum of Art was founded in 1870 with its mission to bring art and art education to the American people. The museum's permanent collection consists of works of art from classical antiquity and ancient Egypt, paintings, and sculptures from nearly all the European masters, and an extensive collection of American and modern art. The Met maintains extensive holdings of African, Asian, Oceanian, Byzantine, and Islamic art. The museum is home to encyclopedic collections of musical instruments, costumes, and accessories, as well as antique weapons and armor from around the world. Several notable interiors, ranging from 1st-century Rome through modern American design, are installed in its galleries.

The Fifth Avenue building opened on March 30, 1880. In 2021, despite the COVID-19 pandemic in New York City, the museum attracted 1,958,000 visitors, ranking fourth on the list of most-visited art museums in the world.</p>
          <p>
            Check out the listing:&nbsp;
            <Link href={`/listing/${listings._id}`} legacyBehavior>
              <a>#{listings._id}</a>
            </Link>
          </p>
        </Card.Body>

        <ListingDetails listing={listings} />
      </Card>
    </div>
  );
}