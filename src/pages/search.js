import { useRouter } from "next/router";
import {useForm} from 'react-hook-form';
import { Row, Col, Form, Button } from 'react-bootstrap';

export default function AdvancedSearch() {
    const router = useRouter();
    const {
      register,
      handleSubmit,
      formState: { errors }
    } = useForm();

    const submitForm = (data) => {
        let queryString = 'searchBy=true';
    
        if (data.geoLocation) {
          queryString += `&geoLocation=${data.geoLocation}`;
        }
    
        if (data.medium) {
          queryString += `&medium=${data.medium}`;
        }
    
        queryString += `&isOnView=${data.isOnView ? true : false}`;
        queryString += `&isHighlight=${data.isHighlight ? true : false}`;
        queryString += `&q=${data.q}`;
    
        router.push(`/artwork?${queryString}`);
    };

    return (
        <>
        <h1>Advanced Search</h1>
        <Form onSubmit={handleSubmit(submitForm)}>
            <Row>
            <Col>
                <Form.Group className="mb-3">
                <Form.Label>Search Query</Form.Label>
                <Form.Control
                    type="text"
                    placeholder=""
                    name="q"
                    isInvalid={!!errors.q}
                    {...register('q', { required: true })}
                />
                <Form.Control.Feedback type="invalid">
                    Search query is required.
                </Form.Control.Feedback>
                </Form.Group>
            </Col>
            </Row>

            <Row>
            <Col md={4}>
                <Form.Label>Search By</Form.Label>
                <Form.Select {...register('searchBy')} className="mb-3" defaultValue="title">
                <option value="title">Title</option>
                <option value="tags">Tags</option>
                <option value="artistOrCulture">Artist or Culture</option>
                </Form.Select>
            </Col>

            <Col md={4}>
                <Form.Group className="mb-3">
                <Form.Label>Geo Location</Form.Label>
                <Form.Control
                    type="text"
                    placeholder=""
                    name="geoLocation"
                    {...register('geoLocation')}
                />
                <Form.Text className="text-muted">
                    Case Sensitive String (e.g., "Europe", "France", "Paris", "China", etc.) – use | for multiple.
                </Form.Text>
                </Form.Group>
            </Col>

            <Col md={4}>
                <Form.Group className="mb-3">
                <Form.Label>Medium</Form.Label>
                <Form.Control
                    type="text"
                    placeholder=""
                    name="medium"
                    {...register('medium')}
                />
                <Form.Text className="text-muted">
                    Case Sensitive String (e.g., "Ceramics", "Paintings", etc.) – use | for multiple.
                </Form.Text>
                </Form.Group>
            </Col>
            </Row>

            <Row>
            <Col>
                <Form.Check
                type="checkbox"
                label="Highlighted"
                name="isHighlight"
                {...register('isHighlight')}
                />
                <Form.Check
                type="checkbox"
                label="Currently on View"
                name="isOnView"
                {...register('isOnView')}
                />
            </Col>
            </Row>

            <Row>
            <Col>
                <br />
                <Button variant="primary" type="submit">
                Submit
                </Button>
            </Col>
            </Row>
        </Form>
        </>
    );
}