import { useRouter } from 'next/router';
import useSWR from 'swr';
import Error from 'next/error';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Link from 'next/link';

const fetcher = (url) => fetch(url).then((res) => res.json());


export default function ArtworkCard({objectID})  {
    const { data, error } = useSWR(
        objectID ? `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}` : null,
        fetcher
    );
    
    if (error || !data || Object.keys(data).length === 0) {
        return <Error statusCode={404} />;
    }
    const image = data.primaryImageSmall && data.primaryImageSmall.trim() !== ''
    ? data.primaryImageSmall
    : 'https://placehold.co/375x375?text=Not+Available';
    const title = data.title || 'N/A';
    const objectDate = data.objectDate || 'N/A';
    const classification = data.classification || 'N/A';
    const medium = data.medium || 'N/A';
    return (
        <div class='mt-5'>
        <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src={image} />
            <Card.Body>
                <Card.Title>{title}</Card.Title>
                <Card.Text>
                    <strong>Date:</strong> {objectDate} <br/>
                    <strong>Classification:</strong> {classification}<br/>
                    <strong>Medium:</strong> {medium}<br/>
                </Card.Text>
                <Link href={`/artwork/${objectID}`} passHref legacyBehavior><Button variant="primary" >ID: {data.objectID}</Button></Link>
            </Card.Body>
        </Card>
        </div>
    );
}