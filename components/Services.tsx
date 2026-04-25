"use client";

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    title: "Destapaciones",
    description: "Desobstrucción de pluviales, cloacas y cocinas. Máquina tecnológica sin dañar caños.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "Plomería General",
    description: "Reparación de pérdidas de agua, cambio de griferías y caños. Instalaciones profesionales.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Emergencias 24/7",
    description: "Atención inmediata las 24 horas. Sin cargo a cualquier zona de CABA y GBA.",
  },
];

export default function Services() {
  return (
    <section className="section services">
      <div className="container">
        <h2 className="section-title">Nuestros Servicios</h2>
        <p className="section-subtitle">
          Soluciones integrales para tu hogar o negocio
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .services {
          background-color: #fafafa;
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

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .service-card {
          background: white;
          border-radius: 16px;
          padding: 32px;
          border: 1px solid #e5e5e5;
          transition: all 0.3s ease;
        }

        .service-card:hover {
          border-color: #dc2626;
          box-shadow: 0 8px 30px rgba(220, 38, 38, 0.1);
          transform: translateY(-4px);
        }

        .service-icon {
          width: 56px;
          height: 56px;
          background: #fef2f2;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #dc2626;
          margin-bottom: 20px;
        }

        .service-title {
          font-size: 20px;
          font-weight: 600;
          color: #1a1a2e;
          margin-bottom: 10px;
        }

        .service-description {
          font-size: 15px;
          color: #666;
          line-height: 1.6;
        }

        @media (max-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .services-grid {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 32px;
          }

          .service-card {
            padding: 24px;
          }
        }
      `}</style>
    </section>
  );
}