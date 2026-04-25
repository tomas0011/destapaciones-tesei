"use client";

export default function SocialProof() {
  const instagramReelUrl = "https://www.instagram.com/reel/DXae0f0iLYD/embed";

  return (
    <section className="section social-proof">
      <div className="container">
        <h2 className="section-title">Verifica Nuestro Trabajo</h2>
        <p className="section-subtitle">
          Mirá cómo resolvemos los problemas de destapación
        </p>

        <div className="reel-container">
          <iframe
            src={instagramReelUrl}
            title="Instagram Reel de Destapaciones Tesei"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>

        <div className="social-links">
          <p className="social-title">Seguinos en redes:</p>
          <div className="social-icons">
            <a
              href="https://www.instagram.com/destapacionestesei"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="social-link instagram"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href="https://www.facebook.com/share/1EVTWAv4ys/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="social-link facebook"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="https://youtube.com/@destapacionestesei5505"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="social-link youtube"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .social-proof {
          background-color: white;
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

        .reel-container {
          max-width: 360px;
          margin: 0 auto 48px;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 8px 40px rgba(0, 0, 0, 0.12);
          aspect-ratio: 9 / 16;
          background: #f0f0f0;
        }

        .reel-container iframe {
          width: 100%;
          height: 100%;
          border: none;
        }

        .social-links {
          text-align: center;
        }

        .social-title {
          font-size: 16px;
          color: #666;
          margin-bottom: 16px;
        }

        .social-icons {
          display: flex;
          justify-content: center;
          gap: 16px;
        }

        .social-link {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transition: all 0.3s ease;
        }

        .instagram {
          background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
        }

        .instagram:hover {
          transform: scale(1.1);
        }

        .facebook {
          background: #1877f2;
        }

        .facebook:hover {
          transform: scale(1.1);
        }

        .youtube {
          background: #ff0000;
        }

        .youtube:hover {
          transform: scale(1.1);
        }

        @media (max-width: 640px) {
          .reel-container {
            max-width: 280px;
          }

          .section-title {
            font-size: 32px;
          }
        }
      `}</style>
    </section>
  );
}