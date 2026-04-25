"use client";

const benefits = [
  {
    icon: "🎯",
    title: "Servicio Calificado",
    description:
      "Somos un servicio calificado para desobstrucción de cañerías. Personal capacitado con años de experiencia.",
  },
  {
    icon: "🛡️",
    title: "100% Garantizado",
    description:
      "Todos nuestros servicios son 100% garantizados. Tu satisfacción es nuestra prioridad.",
  },
  {
    icon: "⚡",
    title: "Atención Rápida",
    description:
      "Llegamos en minutos a tu zona. Servicio urgente con respuesta inmediata.",
  },
];

export default function Benefits() {
  return (
    <section className="section benefits">
      <div className="container">
        <h2 className="section-title">¿Por Qué Elegirnos?</h2>
        <p className="section-subtitle">
          Compromiso, profesionalismo y resultados garantizados en cada trabajo.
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
          background: linear-gradient(180deg, #f8fafc 0%, #e6f3ff 100%);
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .benefit-item {
          text-align: center;
          padding: 32px 24px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 102, 204, 0.08);
          transition: all 0.3s ease;
        }

        .benefit-item:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 102, 204, 0.15);
        }

        .benefit-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }

        .benefit-title {
          font-size: 20px;
          font-weight: 600;
          color: #1a1a2e;
          margin-bottom: 12px;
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
            gap: 20px;
          }

          .benefit-item {
            padding: 24px 20px;
          }

          .benefit-title {
            font-size: 18px;
          }

          .benefit-description {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}