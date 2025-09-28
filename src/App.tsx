import { useState, useEffect } from 'react'
import Lottie from "lottie-react";
import animacion from "./lottie/Furniture isolated.json";
import logo from "./assets/OfiequipoTampLogo.png";
import '../css/normalize.css'
import '../css/App.css'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : ''}`}>
      {/* Header Moderno */}
      <header className={`modern-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <div className="logo-section">
            <img src={logo} alt="Ofiequipo de Tampico" className="company-logo" />
          </div>
          
          <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
            <a href="#inicio" onClick={() => scrollToSection('inicio')}>Inicio</a>
            <a href="#productos" onClick={() => scrollToSection('productos')}>Productos</a>
            <a href="#servicios" onClick={() => scrollToSection('servicios')}>Servicios</a>
            <a href="#nosotros" onClick={() => scrollToSection('nosotros')}>Nosotros</a>
            <a href="#contacto" onClick={() => scrollToSection('contacto')}>Contacto</a>
          </nav>

          <div className="header-actions">
            <button className="theme-toggle" onClick={toggleDarkMode}>
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button 
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section Moderno */}
      <section id="inicio" className="modern-hero">
        <div className="hero-background">
          <div className="hero-particles"></div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🏆 45 años de experiencia</span>
            </div>
            <h1 className="hero-title">
              Mobiliario de Oficina
              <span className="gradient-text">Premium</span>
            </h1>
            <p className="hero-description">
              Transformamos espacios de trabajo con mobiliario de la más alta calidad. 
              Armado gratis, entrega a domicilio y garantía extendida.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">45+</span>
                <span className="stat-label">Años</span>
              </div>
              <div className="stat">
                <span className="stat-number">150K+</span>
                <span className="stat-label">Clientes</span>
              </div>
              <div className="stat">
                <span className="stat-number">200+</span>
                <span className="stat-label">Proyectos/año</span>
              </div>
            </div>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => scrollToSection('productos')}>
                <span>Ver Catálogo</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <a href="https://wa.me/528332133837" className="btn-whatsapp" target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="lottie-container">
              <Lottie animationData={animacion} loop={true} />
            </div>
            <div className="floating-elements">
              <div className="float-element element-1">🪑</div>
              <div className="float-element element-2">💺</div>
              <div className="float-element element-3">🪑</div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Servicios */}
      <section id="servicios" className="services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Servicios</span>
            <h2>¿Por qué elegirnos?</h2>
            <p>Ofrecemos servicios integrales para tu oficina</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Armado Profesional</h3>
              <p>Servicio de armado gratuito por técnicos especializados</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M16 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V8L16 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 3V8H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Entrega a Domicilio</h3>
              <p>Envío gratuito en zona metropolitana de Tampico</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Garantía Extendida</h3>
              <p>Un año de garantía en todos nuestros productos</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M23 21V19C23 18.1645 22.7155 17.3541 22.2094 16.7006C21.7033 16.047 20.9999 15.5854 20.2 15.39" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Asesoría Personalizada</h3>
              <p>Expertos en diseño de espacios de trabajo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Productos */}
      <section id="productos" className="products-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Productos</span>
            <h2>Nuestros productos destacados</h2>
            <p>Mobiliario de oficina de la más alta calidad</p>
          </div>
          <div className="products-grid">
            <div className="product-card">
              <div className="product-image">
                <div className="product-placeholder">🪑</div>
                <div className="product-overlay">
                  <button className="btn-quick-view">Vista rápida</button>
                </div>
              </div>
              <div className="product-info">
                <h3>Mesa Multiusos Italia</h3>
                <p>Mesa versátil perfecta para cualquier espacio de oficina</p>
                <div className="product-price">$2,500 MXN</div>
              </div>
            </div>
            <div className="product-card">
              <div className="product-image">
                <div className="product-placeholder">💺</div>
                <div className="product-overlay">
                  <button className="btn-quick-view">Vista rápida</button>
                </div>
              </div>
              <div className="product-info">
                <h3>Escritorio Rector Estudiante 1.20</h3>
                <p>Escritorio ergonómico ideal para estudiantes y profesionales</p>
                <div className="product-price">$1,800 MXN</div>
              </div>
            </div>
            <div className="product-card">
              <div className="product-image">
                <div className="product-placeholder">🪑</div>
                <div className="product-overlay">
                  <button className="btn-quick-view">Vista rápida</button>
                </div>
              </div>
              <div className="product-info">
                <h3>Silla Versailles</h3>
                <p>Comodidad y elegancia para tu espacio de trabajo</p>
                <div className="product-price">$3,200 MXN</div>
              </div>
            </div>
            <div className="product-card">
              <div className="product-image">
                <div className="product-placeholder">💺</div>
                <div className="product-overlay">
                  <button className="btn-quick-view">Vista rápida</button>
                </div>
              </div>
              <div className="product-info">
                <h3>Silla Athelier Ejecutiva</h3>
                <p>Máximo confort para ejecutivos y profesionales</p>
                <div className="product-price">$4,500 MXN</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección Nosotros */}
      <section id="nosotros" className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <span className="section-badge">Nosotros</span>
              <h2>45 años transformando espacios de trabajo</h2>
              <p>
                Desde 1979, Ofiequipo de Tampico ha sido líder en el mercado de mobiliario de oficina, 
                ofreciendo soluciones integrales para empresas, instituciones y profesionales.
              </p>
              <div className="about-features">
                <div className="feature">
                  <span className="feature-number">45+</span>
                  <span className="feature-text">Años de experiencia</span>
                </div>
                <div className="feature">
                  <span className="feature-number">150K+</span>
                  <span className="feature-text">Clientes satisfechos</span>
                </div>
                <div className="feature">
                  <span className="feature-number">200+</span>
                  <span className="feature-text">Proyectos anuales</span>
                </div>
              </div>
            </div>
            <div className="about-visual">
              <div className="about-image">
                <div className="image-placeholder">🏢</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Contacto */}
      <section id="contacto" className="contact-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Contacto</span>
            <h2>¿Listo para transformar tu oficina?</h2>
            <p>Contáctanos para una cotización personalizada</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-details">
                  <h3>Ubicación</h3>
                  <p>Av. Miguel Hidalgo & Encino 3306<br/>Aguila, 89240 Tampico, Tamps.</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div className="contact-details">
                  <h3>Email</h3>
                  <p>ventas@ofiequipo.com.mx</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div className="contact-details">
                  <h3>Teléfonos</h3>
                  <p>+52 833 213 3837<br/>+52 833 217 2047<br/>+52 833 188 1814</p>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Nombre completo" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Correo electrónico" required />
                </div>
                <div className="form-group">
                  <input type="tel" placeholder="Teléfono" required />
                </div>
                <div className="form-group">
                  <textarea placeholder="Mensaje" rows={4} required></textarea>
                </div>
                <button type="submit" className="btn-submit">
                  <span>Enviar mensaje</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo-section">
                <img src={logo} alt="Ofiequipo de Tampico" className="footer-logo" />
              </div>
              <p>Transformando espacios de trabajo desde 1979</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Productos</h4>
                <a href="#productos">Sillas</a>
                <a href="#productos">Escritorios</a>
                <a href="#productos">Mesas</a>
                <a href="#productos">Archiveros</a>
              </div>
              <div className="footer-column">
                <h4>Servicios</h4>
                <a href="#servicios">Armado</a>
                <a href="#servicios">Entrega</a>
                <a href="#servicios">Garantía</a>
                <a href="#servicios">Asesoría</a>
              </div>
              <div className="footer-column">
                <h4>Empresa</h4>
                <a href="#nosotros">Nosotros</a>
                <a href="#contacto">Contacto</a>
                <a href="#contacto">Ubicación</a>
                <a href="#contacto">Horarios</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Ofiequipo de Tampico S.A. de C.V. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a href="https://wa.me/528332133837" className='whatsapp-float' target="_blank" rel="noopener noreferrer">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
        </svg>
      </a>
    </div>
  )
}

export default App
