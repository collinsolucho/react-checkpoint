import { Welcome } from "../welcome/welcome";
import {
  Navbar,
  Nav,
  Container,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Button,
} from "react-bootstrap";

export function meta() {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <>
      <div>
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Main Content */}
        <Container className="mt-4">
          {/* Heading */}
          <h1 className="text-center mb-4">
            Welcome to My React Bootstrap App
          </h1>

          {/* Cards Row */}
          <div className="row">
            <div className="col-md-4 mb-3">
              <Card>
                <CardBody>
                  <CardTitle>Card 1</CardTitle>
                  <CardText>
                    This is the first card. It contains some sample content to
                    demonstrate the react-bootstrap card component.
                  </CardText>
                  <Button variant="primary">Learn More</Button>
                </CardBody>
              </Card>
            </div>

            <div className="col-md-4 mb-3">
              <Card>
                <CardBody>
                  <CardTitle>Card 2</CardTitle>
                  <CardText>
                    This is the second card. It shows how you can create
                    multiple cards with different content and styling.
                  </CardText>
                  <Button variant="success">Get Started</Button>
                </CardBody>
              </Card>
            </div>

            <div className="col-md-4 mb-3">
              <Card>
                <CardBody>
                  <CardTitle>Card 3</CardTitle>
                  <CardText>
                    This is the third card. React Bootstrap makes it easy to
                    create beautiful and responsive components.
                  </CardText>
                  <Button variant="info">Explore</Button>
                </CardBody>
              </Card>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
