"use client";

const PHONE_NUMBER = "5491140950827";
const PREFILLED_MESSAGE = "Hola, necesito una destapación urgente";

export default function Hero() {
  const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(PREFILLED_MESSAGE)}`;

  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-pattern"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Servicio disponible 24/7
        </div>
        
        <h1 className="hero-title">
          Destapaciones <span className="highlight">Tesei</span>
        </h1>
        
        <p className="hero-subtitle">
          Solucionamos tu problema de cañerías de forma rápida y profesional. 
          Contá con nosotros para cualquier emergencia en tu hogar o negocio.
        </p>
        
        <div className="hero-actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Contactar ahora
          </a>
          
          <a href="tel:+5491140950827" className="btn-secondary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            Llamar
          </a>
        </div>
        
        <div className="hero-info">
          <div className="info-item">
            <span className="info-icon">📍</span>
            <span>Buenos Aires y GBA</span>
          </div>
          <div className="info-item">
            <span className="info-icon">✓</span>
            <span>Trabajo garantizado</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: linear-gradient(145deg, #991b1b 0%, #7f1d1d 50%, #dc2626 100%);
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .hero-pattern {
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(circle at 20% 80%, rgba(252, 165, 165, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(254, 202, 202, 0.15) 0%, transparent 40%);
        }

        .hero-content {
          position: relative;
          z-index: 10;
          padding: 120px 24px;
          max-width: 800px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.25);
          padding: 8px 16px;
          border-radius: 50px;
          font-size: 13px;
          font-weight: 500;
          color: white;
          margin-bottom: 32px;
          letter-spacing: 0.3px;
        }

        .badge-dot {
          width: 8px;
          height: 8px;
          background: #22c55e;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .hero-title {
          font-size: 64px;
          font-weight: 800;
          color: white;
          margin-bottom: 24px;
          line-height: 1.05;
          letter-spacing: -1px;
        }

        .highlight {
          background: linear-gradient(135deg, #fca5a5, #f87171);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 20px;
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.7;
          margin-bottom: 40px;
          max-width: 560px;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          margin-bottom: 48px;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: white;
          color: #dc2626;
          padding: 16px 32px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .btn-primary:hover {
          background: #f8f8f8;
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          border: 2px solid rgba(255, 255, 255, 0.4);
          color: white;
          padding: 14px 26px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: white;
        }

        .hero-info {
          display: flex;
          gap: 32px;
          flex-wrap: wrap;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: rgba(255, 255, 255, 0.8);
          font-size: 15px;
        }

        .info-icon {
          font-size: 18px;
        }

        @media (max-width: 768px) {
          .hero-content {
            padding: 100px 20px 80px;
            text-align: center;
          }

          .hero-title {
            font-size: 40px;
            letter-spacing: -0.5px;
          }

          .hero-subtitle {
            font-size: 17px;
          }

          .hero-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .btn-primary, .btn-secondary {
            justify-content: center;
          }

          .hero-info {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}