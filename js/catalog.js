/**
 * Maison Ámbar — Catálogo de Alta Pastelería y Constantes de Configuración
 */
(() => {
  'use strict';

  const app = (window.MaisonAmbar = window.MaisonAmbar || {});

  app.STORAGE_KEY = 'maison_ambar_active_booking_v1';
  app.WHATSAPP_CONFIG = {
    phone: '584125897720',
    defaultMessage: 'Hola, le escribo porque estoy interesado en su servicio y me gustaría hacer un pedido.'
  };
  app.TIME_SLOTS = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];

  app.DISH_CATALOG = {
    milhojas: {
      kicker: 'Especialidad de la Casa · Merengue & Frutos Rojos',
      title: 'Mini Pavlovas de Fresa y Mora',
      price: '',
      img: 'assets/images/catalogo/torta-14.jpg',
      focal: '50% 44%',
      alt: 'Mini Pavlovas artesanales de merengue crujiente con crema chantilly, fresas frescas, moras, menta y coulis de frutos rojos',
      desc: 'Delicados nidos de merengue crujiente por fuera y suaves por dentro, coronados con crema chantilly ligera, fresas frescas, moras seleccionadas, hojas de menta y salsa natural de frutos rojos.',
      temp: 'Claras de huevo frescas, azúcar pulverizada, un toque de fécula de maíz, gotas de limón, fresas frescas, moras y hojas de hierbabuena.',
      pairing: 'Crema chantilly batida al momento con esencia de vainilla suave y coulis casero de frutos rojos reducido a fuego lento.',
      allergens: 'Contiene huevo y lácteos (sin harina de trigo en el merengue). Se recomienda consumir frescas el mismo día para mantener el merengue crujiente.'
    },
    pistacho: {
      kicker: 'Estilo Vintage · Decoración Floral a Mano',
      title: 'Torta Vintage de Flores Azules',
      price: '',
      img: 'assets/images/catalogo/torta-19.jpg',
      focal: '95% 44%',
      alt: 'Torta vintage blanca decorada a mano con flores azules, perlas y acabado degradado celeste',
      desc: 'Bizcocho casero de vainilla súper esponjoso, decorado completamente a mano en estilo vintage con flores azules de manga pastelera, detalles en celeste y perlas comestibles.',
      temp: 'Harina de trigo seleccionada, huevos frescos, azúcar refinada, leche líquida, mantequilla, esencia de vainilla y polvo de hornear.',
      pairing: 'Relleno cremoso a tu elección (arequipe, crema pastelera, ganache de chocolate o crema de vainilla) y cobertura de crema suave con flores azules y perlas de azúcar.',
      allergens: 'Contiene gluten (trigo), huevo y lácteos. Conservar refrigerada y retirar 15 minutos antes de servir para disfrutar su textura más suave.'
    },
    opera: {
      kicker: 'Diseño Personalizado · Acabado en Blanco & Dorado',
      title: 'Torta Temática Vaquera & Dorado',
      price: '',
      img: 'assets/images/catalogo/torta-02.jpg',
      focal: '50% 58%',
      alt: 'Torta personalizada blanca texturizada con detalles dorados, perlas y decoración temática vaquera',
      desc: 'Torta alta personalizada con acabado rústico en crema blanca texturizada, destellos dorados comestibles, perlas metálicas y toppers temáticos hechos a medida para tu celebración.',
      temp: 'Harina de trigo seleccionada, huevos frescos, azúcar, mantequilla, leche líquida, esencia de vainilla (o cacao en versión chocolate) y polvo de hornear.',
      pairing: 'Relleno cremoso a tu elección (arequipe, crema de chocolate, crema pastelera o vainilla) y cobertura de crema suave texturizada con matizador dorado comestible y perlas de azúcar.',
      allergens: 'Contiene gluten (trigo), huevo y lácteos. Conservar refrigerada y sacar 15 minutos antes de cortar para disfrutar la miga suave.'
    },
    croissant: {
      kicker: 'Viennoiserie · Fermentación Lenta 48 h',
      title: 'Croissant Mantequilla Isigny AOP',
      price: '5,80 €',
      img: 'assets/images/bento-croissant.jpg',
      alt: 'Croissant laminado artesanal mostrando su interior alveolado',
      desc: 'Elaborado con masa madre de cultivo propio y mantequilla normanda de barrica trabajada a 16 °C. Veintisiete capas doradas de corteza crujiente, interior elástico en panal y glaseado sutil de miel de azahar.',
      temp: 'Tibio en las tandas de 09:00, 13:00 y 17:00',
      pairing: 'Chocolate caliente a la taza 70 % al agua mineral o café con leche fresca',
      allergens: 'Contiene gluten (trigo), lácteos y huevo.'
    },
    frambuesa: {
      kicker: 'Edición de Estación · Floral & Frutal',
      title: 'Saint-Honoré de Frambuesa & Lichi',
      price: '12,80 €',
      img: 'assets/images/bento-frambuesa.jpg',
      alt: 'Saint-Honoré de frambuesa fresca, lichi y perlas de choux caramelizadas',
      desc: 'Base de hojaldre invertido coronada por perlas de pasta choux bañadas en caramelo rubio crujiente, compota ácida de frambuesa silvestre sin pectinas pesadas, dados de lichi fresco y ganache montada de rosa damascena.',
      temp: '7 °C — Contraste entre fruta fría y caramelo vítreo',
      pairing: 'Infusión blanca Pai Mu Tan o Champagne Brut Nature',
      allergens: 'Contiene gluten, lácteos y huevo.'
    },
    yuzu: {
      kicker: '100% Libre de Gluten · Cítrico Japonés',
      title: 'Pavlova Cítrica de Yuzu & Albahaca',
      price: '12,00 €',
      img: 'assets/images/bento-yuzu.jpg',
      alt: 'Pavlova cítrica de merengue tostado rellena de crema brillante de yuzu',
      desc: 'Nido ligero de merengue suizo secado durante tres horas a 95 °C y sopleteado suavemente. Alberga un cremoso vibrante de yuzu puro de Kōchi, chantilly de nata fresca sin azúcar añadido y brotes de albahaca limón.',
      temp: '6 °C — Máxima frescura aromática',
      pairing: 'Té verde Sencha japonés de primera cosecha o filtrado Geisha',
      allergens: 'Contiene huevo y lácteos. Elaborado en línea estricta 100 % sin gluten.'
    }
  };
})();
