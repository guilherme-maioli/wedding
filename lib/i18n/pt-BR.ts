export const ptBR = {
  nav: {
    home: "Início",
    photos: "Fotos",
    gifts: "Lista de Presentes",
  },
  hero: {
    tagline: "Casamento",
    date: "02 de outubro de 2027 · 17h00",
    venue: "Fazenda Seringueira",
    countdown: { days: "Dias", hours: "Horas", min: "Min", sec: "Seg" },
    ctaGifts: "Lista de Presentes",
    ctaPhotos: "Nossas Fotos",
  },
  home: {
    event: {
      label: "O Grande Dia",
      title: "Detalhes do Casamento",
      dateLabel: "Data",
      timeLabel: "Horário",
      venueLabel: "Local",
      viewMap: "Ver no mapa",
    },
    gifts: {
      label: "Presentear",
      title: "Lista de Presentes",
      description:
        "Sua presença já é o maior presente. Mas se quiser nos mimar, preparamos uma lista especial de coisas que vão tornar nossa nova vida juntos ainda mais bonita.",
      cta: "Ver Lista de Presentes",
    },
  },
  gifts: {
    label: "Presentear",
    title: "Lista de Presentes",
    description: "Escolha um item e contribua com qualquer valor. Cada contribuição conta!",
    empty: "A lista de presentes será divulgada em breve.",
    contributed: "arrecadados",
    contribute: "Contribuir",
    goalReached: "Meta atingida ✓",
  },
  giftDetail: {
    back: "← Voltar à lista",
    form: {
      name: "Seu nome *",
      email: "Email *",
      amount: "Valor da contribuição (R$) *",
      amountHint: "Mínimo R$1 · Máximo",
      message: "Mensagem (opcional)",
      messagePlaceholder: "Deixe uma mensagem para o casal...",
      submit: "Continuar para Pagamento",
      submitting: "Aguarde...",
      changeAmount: "← Alterar valor",
      contributing: "Contribuindo",
      for: "para",
      errorProcessing: "Erro ao processar pagamento.",
      errorUnexpected: "Erro inesperado.",
    },
  },
  payment: { processing: "Processando..." },
  thanks: {
    title: "Muito Obrigado!",
    message:
      "Sua contribuição foi recebida com todo o nosso amor. Vocês fazem parte do nosso dia especial!",
    messageWithName:
      "{name}, sua contribuição para {gift} foi recebida com todo o nosso amor. Vocês fazem parte do nosso dia especial!",
    backToList: "Ver mais presentes",
    backToHome: "Voltar ao início",
  },
  photos: { label: "Memórias", title: "Nossas Fotos" },
  modal: {
    title: "Escolha seu idioma",
    subtitle: "Elige tu idioma",
    ptLabel: "Português",
    esLabel: "Español",
  },
};

// No `as const` — we need string (not literal) types so es.ts can implement the same shape.
export type Translations = typeof ptBR;
