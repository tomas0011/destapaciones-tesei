"use client";

const PHONE_NUMBER = "5491140950827";
const PREFILLED_MESSAGE = "Hola, necesito una destapación urgente";

export default function Hero() {
  const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(PREFILLED_MESSAGE)}`;

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="wave"></div>
        <div className="wave wave-2"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-badge">🔧 Servicio Profesional</div>
        <h1 className="hero-title">
          Destapaciones <span>Urgentes</span> 24/7
        </h1>
        <p className="hero-subtitle">
          Solución profesional inmediata para tu hogar o negocio. 
          Servicio garantizado en toda Argentina. Atención rápida y eficiente.
        </p>
        
        <div className="hero-cta">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chatear por WhatsApp
          </a>
        </div>
        
        <div className="hero-features">
          <div className="hero-feature">
            <span className="hero-feature-icon">⏱️</span>
            <span>Respuesta inmediata</span>
          </div>
          <div className="hero-feature">
            <span className="hero-feature-icon">🛠️</span>
            <span>Equipo profesional</span>
          </div>
          <div className="hero-feature">
            <span className="hero-feature-icon">✅</span>
            <span>Garantía asegurada</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, #0066cc 0%, #004499 100%);
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          overflow: hidden;
        }

        .wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 200%;
          height: 200px;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23f8fafc' fill-opacity='0.1' d='M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E") repeat-x;
          background-size: 50% 100%;
          animation: wave 15s linear infinite;
        }

        .wave-2 {
          bottom: 10px;
          opacity: 0.5;
          animation: wave 20s linear infinite reverse;
        }

        @keyframes wave {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          padding: 80px 20px;
        }

        .hero-badge {
          display: inline-block;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          padding: 8px 16px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 500;
          color: white;
          margin-bottom: 24px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .hero-title {
          font-size: 56px;
          font-weight: 700;
          color: white;
          margin-bottom: 24px;
          line-height: 1.1;
        }

        .hero-title span {
          display: block;
          color: #25d366;
        }

        .hero-subtitle {
          font-size: 20px;
          color: rgba(255, 255, 255, 0.9);
          max-width: 600px;
          margin: 0 auto 40px;
          line-height: 1.6;
        }

        .hero-cta {
          margin-bottom: 48px;
        }

        .btn-whatsapp {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background-color: #25d366;
          color: white;
          padding: 18px 36px;
          font-size: 18px;
          font-weight: 600;
          border-radius: 12px;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
        }

        .btn-whatsapp:hover {
          background-color: #128c7e;
          transform: scale(1.02);
          box-shadow: 0 6px 30px rgba(37, 211, 102, 0.5);
        }

        .hero-features {
          display: flex;
          justify-content: center;
          gap: 32px;
          flex-wrap: wrap;
        }

        .hero-feature {
          display: flex;
          align-items: center;
          gap: 8px;
          color: rgba(255, 255, 255, 0.9);
          font-size: 15px;
        }

        .hero-feature-icon {
          font-size: 18px;
        }

        @media (max-width: 768px) {
          .hero {
            min-height: auto;
            padding: 60px 0;
          }

          .hero-title {
            font-size: 36px;
          }

          .hero-subtitle {
            font-size: 16px;
          }

          .btn-whatsapp {
            width: 100%;
            padding: 16px 24px;
            font-size: 16px;
          }

          .hero-features {
            flex-direction: column;
            gap: 16px;
          }

          .hero-feature {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}