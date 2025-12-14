import React from "react";
import { Navbar, Container, Nav, Card, Row, Col, Button } from "react-bootstrap";


function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        <Container className="mt-4 text-center">
          <h1>Welcome to My First React App</h1>
        </Container>

        <Container className="mt-4">
          <Row>
            <Col md={4}>
              <Card style={{ width: "18rem" }}>
                <Card.Img
                  variant="top"
                  src="../public/img1.jpeg"
                  alt="Image 1"
                />
                <Card.Body>
                  <Card.Title>Ballerina Bag</Card.Title>
                  <Card.Text>
                    Soft pink, durable leather BALLERINA BAG, inspired by the iconic toe tip of the original ballet shoes.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card style={{ width: "18rem" }}>
                <Card.Img
                  variant="top"
                  src="https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.K3xrG7dI3Dp9rG6HNTifmgHaHa%3Fpid%3DApi&sp=1759330354T8b8358079a3ad9612fd0228e4cdcf20ea982b2b25801062b7d4c3b898a4fa29a"
                  alt="Image 2"
                />
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>
                    This is the second card. It has a different image and text.
                  </Card.Text>
                  <Button variant="success">Learn more</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card style={{ width: "18rem" }}>
                <Card.Img
                  variant="top"
                  src="https://via.placeholder.com/150x180?text=Image+3"
                  alt="Image 3"
                />
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>
                    This is the third card with its own unique style and content.
                  </Card.Text>
                  <Button variant="warning">Discover</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;

// let user = { name: "John" };
//   function getName() { return user.name; }
// function App() {
//  return (
//    <div>
//      <p>{getName()}</p>
//    </div>
//  );
// }
// export default App;