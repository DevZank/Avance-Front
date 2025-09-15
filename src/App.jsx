import './App.css'

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <img src="/LogoMarca.png" alt="Avance" />
          </div>
          <nav className="nav">
            <a href="#templates">Templates</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
            <a href="#carrinho">Carrinho</a>
            <button className="cta-button">Criar meu site</button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="blue-text">ELEVE</span> SEU NEGÓCIO
          </h1>
          <p className="hero-subtitle">
            Tenha um site profissional, rápido e funcional, desenvolvido
            <br />
            sob medida para o seu negócio. Tecnologia, segurança e
            <br />
            modernidade para transformar sua presença online 
          </p>
          <button className="hero-cta">
            <span className="avance-text">A</span>vance para o <span className="digital-text">Digital</span>
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-grid">
          <div className="feature">
            <img src="/Icon Velocidade.png" alt="Velocidade" className="feature-icon" />
            <h3>Seu site pronto em tempo recorde, com qualidade profissional para você começar a vender mais rápido</h3>
          </div>
          <div className="feature">
            <img src="/Icon segurança.png" alt="Proteção" className="feature-icon" />
            <h3>Proteção completa para o seu negócio digital, garantindo confiança e tranquilidade para você e seus clientes</h3>
          </div>
          <div className="feature">
            <img src="/Icon money.png" alt="Economia" className="feature-icon" />
            <h3>Preços acessíveis e ajustados ao tamanho do seu empreendimento, sem surpresas nem custos escondidos</h3>
          </div>
        </div>
      </section>

      {/* Digital Business Section */}
      <section className="digital-business">
        <h2>Negócios que já estão no digital com a Avance</h2>
        <p>Do zero ao digital, veja nossos trabalhos</p>
        
        <div className="portfolio-grid">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="portfolio-item">
              <img src="/Leweys Logo.png" alt="Avance Logo" />
              <h4>Leweys Auto Peças</h4>
              <p>Oficina mecânica</p>
              <span>Acesse site</span>
            </div>
          ))}
        </div>
        
        <div className="cta-section">
          <h3>Quer ter seu negócio no mundo digital?</h3>
          <button className="cta-button-secondary">Crie seu site</button>
        </div>
      </section>

      {/* Steps Section */}
      <section className="steps">
        <div className="steps-grid">
          <div className="step">
            <div className="step-number">1</div>
            <p>Entre em contato com a Avance</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <p>Desde como seu site vai ser</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <p>Seu site está pronto!</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>O que dizem nossos Clientes:</h2>
        <div className="testimonials-grid">
          {[1, 2, 3].map((item) => (
            <div key={item} className="testimonial">
              <div className="testimonial-header">
                <img src="/Leweys Logo.png" alt="Leweys" />
                <span>LEWEYS</span>
              </div>
              <p>
                Lorem Ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="final-cta">
        <h2>Pronto pra elevar seu negócio para o mundo digital?</h2>
        <button className="cta-button-final">Crie seu site</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <img src="/Logo.png" alt="Avance" />
          </div>
          <div className="footer-info">
            <h3>AVANCE</h3>
            <p>Do zero ao digital em um clique</p>
            
            <div className="footer-links">
              <div className="footer-column">
                <a href="#home">Home</a>
                <a href="#inicio">Início</a>
                <a href="#beneficios">Benefícios</a>
                <a href="#portfolio">Portfolio</a>
                <a href="#etapas">Etapas</a>
                <a href="#avaliacoes">Avaliações</a>
              </div>
              <div className="footer-column">
                <a href="#contato">Contato</a>
                <a href="mailto:contato@avance.com.br">contato@avance.com.br</a>
                <a href="tel:(11) 9 9999-9999">(11) 9 9999-9999</a>
                <button className="footer-cta">Crie seu site</button>
              </div>
            </div>
            
            <div className="footer-bottom">
              <p>© 2025 Avance • Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
