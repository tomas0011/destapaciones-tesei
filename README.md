# Destapaciones Tesei - Landing Page

Landing page profesional para servicios de destapaciones y plomería, optimizada para conversión y campañas de Google Ads.

## 🚀 Quick Start

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Producción
npm run build
npm start
```

## 📋 Requisitos

- Node.js 18+
- npm o yarn

## 📁 Estructura

```
├── app/
│   ├── layout.tsx      # Layout principal con meta tags
│   ├── page.tsx        # Página principal
│   └── globals.css     # Estilos globales
├── components/
│   ├── Hero.tsx        # Sección hero con CTA
│   ├── Services.tsx    # Servicios ofrecidos
│   ├── Benefits.tsx    # Beneficios y garantías
│   ├── SocialProof.tsx # Reel de Instagram + redes
│   ├── FinalCTA.tsx    # Llamado a la acción final
│   ├── Footer.tsx      # Footer con contacto
│   └── WhatsAppFloatingButton.tsx # Botón flotante
├── SPEC.md             # Especificación del proyecto
└── package.json
```

## 🎨 Características

- ✅ Mobile-first design
- ✅ Botón flotante de WhatsApp
- ✅ SEO optimizado (meta tags, Open Graph)
- ✅ Instagram Reel embebido
- ✅ Redes sociales integradas
- ✅ Rendimiento optimizado
- ✅ Código limpio y modular

## 📱 Redes Sociales

- Instagram: @destapacionestesei
- Facebook: [Link compartir](https://www.facebook.com/share/1EVTWAv4ys/)
- YouTube: @destapacionestesei5505

## 📞 Contacto

- WhatsApp: +54 9 11 4095-0827
- Zona: Buenos Aires, Argentina

## 🌐 Deploy en Vercel

1. Subir el código a GitHub
2. Ir a [Vercel.com](https://vercel.com)
3. Importar el repositorio
4. Deploy automático

## 🔧 Configuración

El número de WhatsApp se puede cambiar en:
- `components/WhatsAppFloatingButton.tsx`
- `components/Hero.tsx`
- `components/FinalCTA.tsx`
- `components/Footer.tsx`

Cambiar `PHONE_NUMBER = "5491140950827"` al número deseado.