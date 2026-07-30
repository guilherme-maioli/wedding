import type { Translations } from "./pt-BR";

export const es: Translations = {
  nav: {
    home: "Inicio",
    photos: "Fotos",
    gifts: "Lista de Regalos",
  },
  hero: {
    tagline: "Boda",
    date: "02 de octubre de 2027 · 17h00",
    venue: "Fazenda Seringueira",
    countdown: { days: "Días", hours: "Horas", min: "Min", sec: "Seg" },
    ctaGifts: "Lista de Regalos",
    ctaPhotos: "Nuestras Fotos",
  },
  home: {
    event: {
      label: "El Gran Día",
      title: "Detalles de la Boda",
      dateLabel: "Fecha",
      timeLabel: "Hora",
      venueLabel: "Lugar",
      viewMap: "Ver en el mapa",
    },
    gifts: {
      label: "Regalos",
      title: "Lista de Regalos",
      description:
        "Tu presencia ya es el mejor regalo. Pero si quieres mimarnos, hemos preparado una lista especial de cosas que harán nuestra nueva vida juntos aún más bonita.",
      cta: "Ver Lista de Regalos",
    },
  },
  gifts: {
    label: "Regalos",
    title: "Lista de Regalos",
    description: "Elige un artículo y contribuye con cualquier monto. ¡Cada contribución cuenta!",
    empty: "La lista de regalos se publicará pronto.",
    contributed: "recaudados",
    contribute: "Contribuir",
    goalReached: "Meta alcanzada ✓",
  },
  giftDetail: {
    back: "← Volver a la lista",
    form: {
      name: "Tu nombre *",
      email: "Email *",
      amount: "Monto de la contribución (R$) *",
      amountHint: "Mínimo R$1 · Máximo",
      message: "Mensaje (opcional)",
      messagePlaceholder: "Deja un mensaje para los novios...",
      submit: "Continuar al Pago",
      submitting: "Espere...",
      changeAmount: "← Cambiar monto",
      contributing: "Contribuyendo",
      for: "para",
      errorProcessing: "Error al procesar el pago.",
      errorUnexpected: "Error inesperado.",
    },
  },
  payment: { processing: "Procesando..." },
  thanks: {
    title: "¡Muchas Gracias!",
    message:
      "Tu contribución fue recibida con todo nuestro amor. ¡Hacéis parte de nuestro día especial!",
    messageWithName:
      "{name}, tu contribución para {gift} fue recibida con todo nuestro amor. ¡Hacéis parte de nuestro día especial!",
    backToList: "Ver más regalos",
    backToHome: "Volver al inicio",
  },
  photos: { label: "Memorias", title: "Nuestras Fotos" },
  modal: {
    title: "Escolha seu idioma",
    subtitle: "Elige tu idioma",
    ptLabel: "Português",
    esLabel: "Español",
  },
};
