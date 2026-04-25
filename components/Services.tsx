"use client";

const services = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    title: "Destapaciones de Cañerías",
    description:
      "Desobstrucción de pluviales, cloacas y cocinas. Máquina tecnológica sin dañar caños. Solución definitiva a tus problemas de obstrucción.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "Plomería General",
    description:
      "Reparación de pérdidas de agua, cambio de griferías y caños. Instalaciones sanitarias profesionales. Todo tipo de arreglos domésticos.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Emergencias 24/7",
    description:
      "Atención inmediata las 24 horas, los 7 días de la semana. Sin cargo a cualquier zona de CABA y GBA. Rápido en tu domicilio.",
  },
];

export default function Services() {
  return (
    <section className="section services">
      <div className="container">
        <h2 className="section-title">Nuestros Servicios</h2>
        <p className="section-subtitle">
          Soluciones integrales para tu hogar o negocio. Profesionales especializados
          con años de experiencia en el rubro.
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
          background-color: white;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .service-card {
          background: #f8fafc;
          border-radius: 16px;
          padding: 32px;
          border-left: 4px solid #0066cc;
          transition: all 0.3s ease;
        }

        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 102, 204, 0.15);
        }

        .service-icon {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, #0066cc 0%, #004499 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          margin-bottom: 20px;
        }

        .service-title {
          font-size: 20px;
          font-weight: 600;
          color: #1a1a2e;
          margin-bottom: 12px;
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
            gap: 20px;
          }

          .service-card {
            padding: 24px;
          }

          .service-title {
            font-size: 18px;
          }

          .service-description {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}