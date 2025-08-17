// import { useRouter } from 'next/router';
// import useSWR from 'swr';
// import Error from 'next/error';
// import Button from 'react-bootstrap/Button';
// import Card from 'react-bootstrap/Card';
// import Link from 'next/link';

// const fetcher = (url) => fetch(url).then((res) => res.json());

// export default function ArtworkCardDetail({objectID})  {
//     const { data, error } = useSWR(
//         objectID ? `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}` : null,
//         fetcher
//     );
    
    
//     if (error || !data || Object.keys(data).length === 0) {
//         return <Error statusCode={404} />;
//     }

//     const image = data.primaryImageSmall && data.primaryImageSmall.trim() !== ''
//     ? data.primaryImageSmall
//     : 'https://placehold.co/375x375?text=Not+Available';
//     const title = data.title || 'N/A';
//     const objectDate = data.objectDate || 'N/A';
//     const classification = data.classification || 'N/A';
//     const medium = data.medium || 'N/A';
//     const artist = data.artistDisplayName || 'N/A';
//     const creditLine = data.creditLine || 'N/A';
//     const dimension = data.dimensions;
//     return (
//         <Card className='flex'>
//             <Card.Img variant="top" src={image} />
//             <br />
//             <br />
//             <Card.Body>
//                 <Card.Title class='h5'>{title}</Card.Title>
//                 <Card.Text>
//                     <strong>Date:</strong> {objectDate} <br/>
//                     <strong>Classification:</strong> {classification} <br/>
//                     <strong>Medium:</strong> {medium} <br/>
//                     <strong>Artist:</strong> {artist} <a href={data.artistWikidata_URL} target="_blank" rel="noreferrer" >wiki</a><br/>
//                     <strong>Credit Line:</strong> {creditLine} <br/>
//                     <strong>Dimensions:</strong> {dimension} <br/>
//                 </Card.Text>
//             </Card.Body>
//         </Card>
//     );
// }

import { useRouter } from 'next/router';
import useSWR from 'swr';
import Error from 'next/error';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Link from 'next/link';
import { useAtom } from 'jotai';  // Import useAtom from Jotai
import { favouritesAtom } from '../../store';  // Import the favouritesAtom
import { useState } from 'react';

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function ArtworkCardDetail({ objectID }) {
    const { data, error } = useSWR(
        objectID ? `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}` : null,
        fetcher
    );

    const [favouritesList, setFavouritesList] = useAtom(favouritesAtom); 
    const [showAdded, setShowAdded] = useState(favouritesList.includes(objectID)); 

    const favouritesClicked = () => {
        if (showAdded) {
            // Remove from favourites
            setFavouritesList(current => current.filter(fav => fav !== objectID));
            setShowAdded(false);
        } else {
            // Add to favourites
            setFavouritesList(current => [...current, objectID]);
            setShowAdded(true);
        }
    };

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
    const artist = data.artistDisplayName || 'N/A';
    const creditLine = data.creditLine || 'N/A';
    const dimension = data.dimensions;

    return (
        <Card className="flex">
            <Card.Img variant="top" src={image} />
            <br />
            <br />
            <Card.Body>
                <Card.Title className="h5">{title}</Card.Title>
                <Card.Text>
                    <strong>Date:</strong> {objectDate} <br />
                    <strong>Classification:</strong> {classification} <br />
                    <strong>Medium:</strong> {medium} <br />
                    <strong>Artist:</strong> {artist} <a href={data.artistWikidata_URL} target="_blank" rel="noreferrer">wiki</a><br />
                    <strong>Credit Line:</strong> {creditLine} <br />
                    <strong>Dimensions:</strong> {dimension} <br />
                </Card.Text>
                {/* Button to toggle artwork in and out of favourites */}
                <Button
                    variant={showAdded ? 'primary' : 'outline-primary'}
                    onClick={favouritesClicked}
                >
                    {showAdded ? '+ Favourite (added)' : '+ Favourite'}
                </Button>
            </Card.Body>
        </Card>
    );
}
