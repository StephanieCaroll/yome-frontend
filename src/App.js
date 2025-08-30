import React, { useState, useEffect } from 'react';
import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  Button,
  Card,
  Spinner,
  Alert,
  Form,
  Modal,
  InputGroup,
  FormControl
} from 'react-bootstrap';
import { FaStar } from 'react-icons/fa'; // Para as estrelas
import './style.css';

// Dados de mangás
const mangaData = [
  {
    id: 1,
    title: 'A Lenda do Dragão Carmesim',
    coverUrl: 'https://placehold.co/200x300/3e3934/c2b8ae?text=Manga+1',
    description: 'Em um mundo de magia e espadas, um jovem herói descobre um segredo ancestral.',
    genres: ['Aventura', 'Fantasia'],
    rating: 4.8,
    chapters: 24
  },
  {
    id: 2,
    title: 'Sombras da Noite Eterna',
    coverUrl: 'https://placehold.co/200x300/3e3934/c2b8ae?text=Manga+2',
    description: 'Um mistério gótico se desenrola em uma mansão esquecida, onde o passado se recusa a morrer.',
    genres: ['Mistério', 'Horror'],
    rating: 4.5,
    chapters: 18
  },
  {
    id: 3,
    title: 'O Diário do Viajante Estelar',
    coverUrl: 'https://placehold.co/200x300/3e3934/c2b8ae?text=Manga+3',
    description: 'Acompanhe as aventuras de um explorador solitário pelos confins da galáxia.',
    genres: ['Ficção Científica', 'Aventura'],
    rating: 4.7,
    chapters: 32
  },
  {
    id: 4,
    title: 'O Último Alquimista',
    coverUrl: 'https://placehold.co/200x300/3e3934/c2b8ae?text=Manga+4',
    description: 'Em uma era de tecnologia, um mestre da alquimia luta para preservar sua arte.',
    genres: ['Fantasia', 'Drama'],
    rating: 4.3,
    chapters: 15
  },
];

// Componente de Card de Manga separado para melhor organização
const MangaCard = ({ manga, onShow }) => (
  <Card className="h-100 vintage-card">
    <Card.Img
      variant="top"
      src={manga.coverUrl}
      alt={`Capa de ${manga.title}`}
      className="manga-cover-img"
    />
    <Card.Body className="d-flex flex-column">
      <Card.Title className="text-vintage-300 fs-5 font-cinzel">
        {manga.title}
      </Card.Title>
      <div className="mb-2">
        {manga.genres.map(genre => (
          <span key={genre} className="badge bg-secondary me-1">{genre}</span>
        ))}
      </div>
      <div className="d-flex justify-content-between mb-2">
        <span className="text-vintage-500">
          <i className="bi bi-star-fill text-warning me-1"></i>
          {manga.rating}
        </span>
        <span className="text-vintage-500">
          Cap. {manga.chapters}
        </span>
      </div>
      <Card.Text className="text-vintage-500 manga-description">
        {manga.description}
      </Card.Text>
      <Button variant="primary" className="mt-auto" onClick={() => onShow(manga)}>
        <i className="bi bi-book me-2"></i>Ler Agora
      </Button>
    </Card.Body>
  </Card>
);

// Componente principal
const App = () => {
  const [mangas, setMangas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedManga, setSelectedManga] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [rating, setRating] = useState(0);
  
  useEffect(() => {
    const fetchMangaData = async () => {
      try {
        // Simulando um delay de API
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setMangas(mangaData);
        setLoading(false);
      } catch (err) {
        console.error("Erro ao buscar dados:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMangaData();
  }, []);

  const handleShow = (manga) => {
    setSelectedManga(manga);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedManga(null);
    setComments([]);
    setNewComment('');
    setRating(0);
  };

  const handleCommentSubmit = () => {
    if (newComment) {
      setComments([...comments, { text: newComment, rating }]);
      setNewComment('');
      setRating(0);
    }
  };

  return (
    <div className="bg-cream text-brown min-h-screen d-flex flex-column">
      {/* Header e Navegação */}
      <Navbar bg="light" expand="lg" className="border-bottom vintage-footer sticky-top">
        <Container>
          <Navbar.Brand href="#home" className="font-cinzel text-brown fs-4">
            <img src="/Yomi.png" alt="Logo Yomi" className="logo" style={{ width: '60px', marginRight: '10px' }} />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home" className="text-brown vintage-link">
                <i className="bi bi-house-door me-1"></i>Início
              </Nav.Link>
              <Nav.Link href="#mangas" className="text-brown vintage-link">
                <i className="bi bi-collection me-1"></i>Mangás
              </Nav.Link>
              <Nav.Link href="#generos" className="text-brown vintage-link">
                <i className="bi bi-tags me-1"></i>Gêneros
              </Nav.Link>
            </Nav>
            <Form className="d-flex me-3">
              <Form.Control
                type="search"
                placeholder="Pesquisar"
                className="me-2"
                aria-label="Pesquisar"
              />
              <Button variant="outline-brown">Buscar</Button>
            </Form>
            <div className="d-flex">
              <Button variant="outline-primary" className="vintage-button me-2">
                <i className="bi bi-box-arrow-in-right me-1"></i>Entrar
              </Button>
              <Button variant="primary" className="vintage-button">
                <i className="bi bi-person-plus me-1"></i>Registrar
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Conteúdo Principal */}
      <main className="flex-grow-1">
        <Container className="my-5">
          {/* Hero Section */}
          <Row className="justify-content-center text-center py-5">
            <Col md={10} lg={8}>
              <h1 className="vintage-heading-hero mb-4">
                Seu Portal para o Mundo dos Mangás
              </h1>
              <p className="mt-4 fs-4 fst-italic text-brown">
                Mergulhe em histórias épicas e universos fascinantes.
              </p>
              <div className="mt-4">
                <Button variant="primary" size="lg" className="vintage-button me-3">
                  Explorar Mangás
                </Button>
                <Button variant="outline-primary" size="lg" className="vintage-button">
                  Mais Populares
                </Button>
              </div>
            </Col>
          </Row>

          {/* Seção de Mangás Populares */}
          <section className="my-5">
            <Row className="text-center mb-4">
              <Col>
                <h2 className="text-4xl font-cinzel text-brown fw-bold">
                  <i className="bi bi-fire me-2"></i>Mangás Populares
                </h2>
                <p className="text-brown mt-2">
                  Os títulos mais acessados pelos nossos leitores
                </p>
              </Col>
            </Row>
            
            {loading ? (
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3 text-brown">Carregando mangás...</p>
              </div>
            ) : error ? (
              <Alert variant="danger" className="text-center">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </Alert>
            ) : (
              <Row xs={1} sm={2} md={3} lg={4} className="g-4 justify-content-center">
                {mangas.map(manga => (
                  <Col key={manga.id}>
                    <MangaCard manga={manga} onShow={handleShow} />
                  </Col>
                ))}
              </Row>
            )}
          </section>
        </Container>
      </main>

      {/* Modal para detalhes do mangá */}
      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedManga?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col md={4}>
              <img src={selectedManga?.coverUrl} alt={`Capa de ${selectedManga?.title}`} className="img-fluid mb-3" />
              <div className="d-flex align-items-center">
                <span className="me-2">Avaliação:</span>
                {[...Array(5)].map((_, index) => (
                  <FaStar key={index} color={index < Math.round(selectedManga?.rating) ? "#FFD700" : "#e4e5e9"} />
                ))}
              </div>
              <p><strong>Páginas:</strong> {selectedManga?.chapters}</p>
            </Col>
            <Col md={8}>
              <p>{selectedManga?.description}</p>
              <h5>Comentários</h5>
              <div className="mb-3">
                <InputGroup>
                  <FormControl
                    placeholder="Deixe seu comentário..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                  <Button variant="outline-secondary" onClick={handleCommentSubmit}>Enviar</Button>
                </InputGroup>
                <div className="d-flex align-items-center mb-2">
                  <span className="me-2">Avalie:</span>
                  {[...Array(5)].map((_, index) => (
                    <FaStar
                      key={index}
                      color={index < rating ? "#FFD700" : "#e4e5e9"}
                      onClick={() => setRating(index + 1)}
                      style={{ cursor: 'pointer' }}
                    />
                  ))}
                </div>
              </div>
              <div>
                {comments.map((comment, index) => (
                  <div key={index} className="border p-2 mb-2 rounded">
                    <div className="d-flex align-items-center">
                      <span className="me-2">Avaliação:</span>
                      {[...Array(5)].map((_, starIndex) => (
                        <FaStar key={starIndex} color={starIndex < comment.rating ? "#FFD700" : "#e4e5e9"} />
                      ))}
                    </div>
                    <p>{comment.text}</p>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Fechar
          </Button>
          <Button variant="primary">Ler Mangá</Button>
        </Modal.Footer>
      </Modal>

      {/* Footer */}
      <footer className="text-center py-4 vintage-footer">
        <Container>
          <Row>
            <Col md={4} className="mb-3 mb-md-0">
              <h5 className="text-brown font-cinzel">YOME</h5>
              <p className="text-brown small">
                Seu portal para o melhor dos mangás online.
              </p>
            </Col>
            <Col md={4} className="mb-3 mb-md-0">
              <h5 className="text-brown">Links Rápidos</h5>
              <Nav className="flex-column">
                <Nav.Link href="#home" className="text-brown py-1">Início</Nav.Link>
                <Nav.Link href="#mangas" className="text-brown py-1">Mangás</Nav.Link>
                <Nav.Link href="#sobre" className="text-brown py-1">Sobre Nós</Nav.Link>
              </Nav>
            </Col>
            <Col md={4}>
              <h5 className="text-brown">Contato</h5>
              <div className="text-brown small">
                <p>contato@yome.com</p>
                <div className="social-icons">
                  <a href="#" className="text-brown me-2"><i className="bi bi-facebook"></i></a>
                  <a href="#" className="text-brown me-2"><i className="bi bi-twitter"></i></a>
                  <a href="#" className="text-brown me-2"><i className="bi bi-instagram"></i></a>
                </div>
              </div>
            </Col>
          </Row>
          <hr className="my-3 border-brown" />
          <p className="text-sm text-brown mb-0">
            © {new Date().getFullYear()} Yome. Todos os direitos reservados.
          </p>
        </Container>
      </footer>
    </div>
  );
};

export default App;
