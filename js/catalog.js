/**
 * Maison Ámbar — Catálogo de Alta Pastelería y Constantes de Configuración
 */
(() => {
  'use strict';

  const app = (window.MaisonAmbar = window.MaisonAmbar || {});

  app.STORAGE_KEY = 'maison_ambar_active_booking_v1';
  app.TIME_SLOTS = ['10:00', '11:30', '13:00', '16:30', '17:30', '18:45'];

  app.DISH_CATALOG = {
    milhojas: {
      kicker: 'Creación Insignia · Ensamblado al Minuto',
      title: 'Milhojas Imperial de Vainilla Tahití',
      price: '14,50 €',
      img: 'assets/images/bento-milhojas.jpg',
      alt: 'Milhojas Imperial de Vainilla Tahití sobre cerámica artesanal',
      desc: 'Tres láminas finísimas de hojaldre inverso caramelizado con azúcar moscovado, intercaladas al instante de tu pedido con muselina ligera de doble vainilla (Bourbon de Madagascar y Tahití) e hilo tibio de caramelo a la flor de sal.',
      temp: '14 °C en crema / Hojaldre templado recién caramelizado',
      pairing: 'Té Oolong Dong Ding (Taiwán, 88 °C) o Champagne Blanc de Blancs',
      allergens: 'Contiene gluten (trigo), lácteos y huevo. Trazas de frutos de cáscara.'
    },
    pistacho: {
      kicker: 'Favorito del Salón · Fruto Seco de Origen',
      title: 'Paris-Brest de Pistacho de Bronte',
      price: '13,00 €',
      img: 'assets/images/bento-pistacho.jpg',
      alt: 'Paris-Brest de Pistacho de Bronte relleno de crema diplomática y praliné',
      desc: 'Corona de pasta choux coronada con craquelin crujiente y pistachos verdes sicilianos tostados a baja temperatura en nuestro obrador. Rellena de crema diplomática sedosa y un corazón líquido de praliné puro al 100 %.',
      temp: '8 °C — Reposo previo de 6 minutos antes del pase a mesa',
      pairing: 'Filtrado V60 · Finca El Paraíso Geisha (notas de jazmín y bergamota)',
      allergens: 'Contiene frutos de cáscara (pistacho, almendra), gluten, lácteos y huevo.'
    },
    opera: {
      kicker: 'Origen Único · Cacao Tumaco 75%',
      title: 'Tarta Ópera Cacao 75% & Avellana',
      price: '13,50 €',
      img: 'assets/images/bento-opera.jpg',
      alt: 'Tarta Ópera Cacao 75% con glaseado espejo oscuro y pan de oro',
      desc: 'Siete capas milimétricas de bizcocho Joconde de almendra embebido en espresso de tueste ligero, ganache intensa de cacao colombiano al 75 %, feuilletine crujiente de avellana del Piamonte y hoja de oro comestible de 24 quilates.',
      temp: '12 °C para fundencia limpia de la manteca de cacao',
      pairing: 'Espresso doble etíope o copa de Pedro Ximénez añejo en pequeñas dosis',
      allergens: 'Contiene frutos de cáscara (avellana, almendra), soja, gluten, lácteos y huevo.'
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
