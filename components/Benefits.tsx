"use client";

const benefits = [
  {
    icon: "🎯",
    title: "Servicio Calificado",
    description: "Personal capacitado con años de experiencia en desobstrucción de cañerías.",
  },
  {
    icon: "🛡️",
    title: "100% Garantizado",
    description: "Todos nuestros servicios tienen garantía. Tu satisfacción es nuestra prioridad.",
  },
  {
    icon: "⚡",
    title: "Atención Rápida",
    description: "Llegamos en minutos a tu zona. Respuesta inmediata para emergencias.",
  },
];

export default function Benefits() {
  return (
    <section className="section benefits">
      <div className="container">
        <h2 className="section-title">¿Por Qué Elegirnos?</h2>
        <p className="section-subtitle">
          Compromiso y profesionalismo en cada trabajo
        </p>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-item">
              <div className="benefit-icon">{benefit.icon}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .benefits {
          background: linear-gradient(180deg, #fff 0%, #fef2f2 100%);
        }

        .section-title {
          font-size: 42px;
          font-weight: 700;
          color: #1a1a2e;
          text-align: center;
          margin-bottom: 12px;
        }

        .section-subtitle {
          font-size: 18px;
          color: #666;
          text-align: center;
          margin-bottom: 48px;
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .benefit-item {
          text-align: center;
          padding: 32px 24px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
          border: 1px solid transparent;
        }

        .benefit-item:hover {
          border-color: #dc2626;
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(220, 38, 38, 0.1);
        }

        .benefit-icon {
          font-size: 40px;
          margin-bottom: 16px;
        }

        .benefit-title {
          font-size: 20px;
          font-weight: 600;
          color: #1a1a2e;
          margin-bottom: 10px;
        }

        .benefit-description {
          font-size: 15px;
          color: #666;
          line-height: 1.6;
        }

        @media (max-width: 1024px) {
          .benefits-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .benefits-grid {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 32px;
          }

          .benefit-item {
            padding: 24px 20px;
          }
        }
      `}</style>
    </section>
  );
}