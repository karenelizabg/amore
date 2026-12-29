export const PLANES = [
  {
    "id": "basica",
    "nombre": "Básica",
    "precio": 600,
    "frase": "Todo lo necesario para compartir tu gran día.",
    "incluye": [
      "Diseño personalizado",
      "Fecha, hora y ubicación",
      "Cuenta regresiva",
      "Google Maps",
      "Galería de fotografías",
      "Confirmación por WhatsApp",
      "Música de fondo",
      "Animaciones y transiciones",
      "PDF de recuerdo"
    ]
  },
  {
    "id": "premium",
    "nombre": "Premium",
    "precio": 800,
    "frase": "Una experiencia más completa para ti y tus invitados.",
    "recomendado": true,
    "encabezadoLista": "Todo lo incluido en Básica, más:",
    "incluye": [
      "Diseño con mayor nivel de detalle",
      "Formulario de confirmación (RSVP)",
      "Pases de invitados",
      "Mesa de regalos",
      "Código de vestimenta"
    ]
  }
];

/* true = incluido, false = no incluido, texto = se muestra tal cual */
export const COMPARACION = [
  {
    "beneficio": "Diseño",
    "basica": "Personalizado",
    "premium": "Mayor nivel de detalle"
  },
  {
    "beneficio": "Fecha, hora y ubicación del evento",
    "basica": true,
    "premium": true
  },
  {
    "beneficio": "Cuenta regresiva",
    "basica": true,
    "premium": true
  },
  {
    "beneficio": "Botón de acceso a Google Maps",
    "basica": true,
    "premium": true
  },
  {
    "beneficio": "Galería de fotografías",
    "basica": true,
    "premium": true
  },
  {
    "beneficio": "Confirmación de asistencia por WhatsApp",
    "basica": true,
    "premium": true
  },
  {
    "beneficio": "Música de fondo",
    "basica": true,
    "premium": true
  },
  {
    "beneficio": "Animaciones y transiciones",
    "basica": true,
    "premium": true
  },
  {
    "beneficio": "PDF de recuerdo",
    "basica": true,
    "premium": true
  },
  {
    "beneficio": "Formulario personalizado para confirmar asistencia (RSVP)",
    "basica": false,
    "premium": true
  },
  {
    "beneficio": "Pases de invitados",
    "basica": false,
    "premium": true
  },
  {
    "beneficio": "Mesa de regalos",
    "basica": false,
    "premium": true
  },
  {
    "beneficio": "Código de vestimenta",
    "basica": false,
    "premium": true
  }
];

export const CONDICIONES = [
  {
    "titulo": "Pago",
    "texto": "Pagas al aprobar la vista previa final y entonces recibes tu enlace."
  },
  {
    "titulo": "Vigencia",
    "texto": "Tu invitación permanece activa hasta 3 meses después del evento."
  },
  {
    "titulo": "Recuerdo",
    "texto": "Te entregamos un PDF idéntico a tu invitación."
  }
];
