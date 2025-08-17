import React from 'react';
import { Navbar, Nav, Container, FormControl, Form, Button, Row, Col, Dropdown } from 'react-bootstrap';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useAtom } from 'jotai';
import { searchHistoryAtom } from '../../store'; // Adjust path as needed

const MainNav = () => {
  const router = useRouter();
  const [searchField, setSearchField] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom); // Using Jotai for search history


  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchField.trim() !== '') {
      router.push(`/artwork?title=true&q=${searchField}`);
      const queryString = `title=true&q=${searchField}`;      
      setSearchHistory((current) => [...current, queryString]);
      router.push(`/artwork?${queryString}`);
      setSearchField(''); 
    }
  };
  // Handle re-running a search from history
  const runSearchFromHistory = (query) => {
    router.push(`/artwork?${query}`);
    };
  

  return (
    <>
    <Navbar expanded={isExpanded} bg='dark' className="navbar-dark bg-dark fixed-top navbar navbar-expand-md navbar-light" variant="dark" >
      <Container>
        <Navbar.Brand>Kevin Phan</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" onClick={() => setIsExpanded(prev => !prev)}/>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto" onClick={() => setIsExpanded(false)}>
            <Link href="/about" passHref legacyBehavior>
              <Nav.Link active={router.pathname === '/about'}>Home</Nav.Link>
            </Link>
            <Link href="/" passHref legacyBehavior>
              <Nav.Link active={router.pathname === '/'}>Advanced Search</Nav.Link>
            </Link>
            <Link href="/favourites" passHref legacyBehavior onClick={() => setIsExpanded(false)}>
              <Nav.Link active={router.pathname === '/favourites'}>
                Favourites
              </Nav.Link>
            </Link>
          </Nav>

          <Nav>
            <Dropdown>
              <Dropdown.Toggle variant="success" id="dropdown-basic">
                Search History
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {searchHistory.length === 0 ? (
                  <Dropdown.Item disabled>No recent search history</Dropdown.Item>
                ) : (
                  searchHistory.map((query, index) => (
                    <Dropdown.Item key={index} onClick={() => runSearchFromHistory(query)} active={router.pathname === `/artwork?${query}`}>
                      {query.split('=')[2]} 
                    </Dropdown.Item>
                  ))
                )}
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
          <Nav>
            <Form inline className='d-flex' onSubmit={handleSubmit}>
                <Row>
                  <Col xs="auto">
                    <FormControl
                      type="search"
                      placeholder="Search"
                      className="mr-sm-2"
                      value={searchField}
                      onChange={(e) => setSearchField(e.target.value)}
                    />
                  </Col>
                  <Col xs="auto">
                    <Button type="submit" variant="outline-light">Submit</Button>
                  </Col>
                </Row>
            </Form>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  );
};

export default MainNav;

