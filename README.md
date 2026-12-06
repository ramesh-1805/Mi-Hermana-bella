# Maison Ámbar — Alta Pastelería & Salón de Degustación

Proyecto web de producción dividido de forma modular en **HTML5 semántico, CSS moderno y JavaScript puro (ES2022+)**, con **cero dependencias externas** y compatible tanto abriendo `index.html` directamente (`file://`) como mediante servidor HTTP.

## Estructura modular de la carpeta `maison-ambar`

```text
maison-ambar/
├── index.html                    # Documento principal semántico, SEO, Open Graph y JSON-LD
├── css/
│   ├── tokens.css                # Variables de diseño (:root), paleta, tipografía y escalas
│   ├── base.css                  # Reset moderno, accesibilidad (:focus-visible, skip-link) y botones
│   ├── header-hero.css           # Sticky Header adaptativo, menú móvil y Hero 100svh con video
│   ├── bento-menu.css            # Filtros interactivos, Bento Grid asimétrico, maridajes y Obrador
│   ├── marquee-salon.css         # Marquee infinito de reseñas, sección El Salón y Footer
│   └── modals.css                # Modales nativos <dialog> (Reserva de mesa y Ficha de cata)
├── js/
│   ├── catalog.js                # Datos estructurados de las creaciones y turnos horarios
│   ├── navigation.js             # Sticky Header, estado vivo de horneado, scroll-spy y menú móvil
│   ├── hero-video.js             # Control accesible del video y soporte prefers-reduced-motion
│   ├── bento-marquee.js          # Filtrado del Bento Grid y clonado accesible del Marquee
│   ├── booking.js                # Reserva de mesa, validación, localStorage, .ics y notas de cata
│   └── main.js                   # Punto de entrada e inicialización ordenada
├── assets/
│   ├── images/                   # Fotografía editorial propia de alta pastelería
│   └── video/
│       └── hero-atelier.webm     # Video cinematográfico en bucle continuo
├── robots.txt
└── README.md
```

## Ejecución local

1. **Directa:** Haz doble clic sobre `index.html` en cualquier navegador moderno.
2. **Servidor local (opcional):**
   ```bash
   npx serve .
   ```
