# Design: Internacionalização PT-BR / ES

**Data:** 2026-07-30  
**Escopo:** Páginas públicas do site de casamento Jessica & Guilherme  
**Fora do escopo:** Painel admin (`/admin/*`)

---

## Objetivo

Adicionar suporte a português (Brasil) e espanhol (Espanha) no site público. O idioma é escolhido pelo visitante na primeira entrada, salvo em `localStorage`, e pode ser alterado a qualquer momento pelo seletor de bandeiras no Navbar.

---

## Arquitetura

### Novos arquivos

```
lib/i18n/
  pt-BR.ts          — objeto com todas as strings em português
  es.ts             — objeto com todas as strings em espanhol
  index.ts          — tipo Locale, dicionário, helper de acesso

context/
  LanguageContext.tsx — Provider + hook useLanguage()

components/
  LanguageModal.tsx   — Modal de escolha na primeira visita
```

### Arquivos modificados

| Arquivo | Mudança |
|---|---|
| `app/layout.tsx` | Envolve `<body>` com `LanguageProvider` + adiciona `<LanguageModal />` |
| `app/page.tsx` | Extrai texto inline para novo `HomeContent.tsx` (client component) |
| `components/Navbar.tsx` | Adiciona seletor de bandeiras (desktop + mobile) |
| `components/HeroSection.tsx` | Consome `useLanguage()` para labels do countdown e botões |
| `components/Countdown.tsx` | Recebe labels via prop ao invés de strings hardcoded |
| `components/GiftCard.tsx` | Consome `useLanguage()` para "arrecadados", "Contribuir", "Meta atingida" |
| `components/ContributionForm.tsx` | Consome `useLanguage()` para todos os labels e mensagens |
| `app/lista/page.tsx` | Extrai texto visível para `ListaContent.tsx` (client component) |
| `app/lista/[id]/page.tsx` | Extrai texto para `GiftDetailContent.tsx` (client component) |
| `app/obrigado/page.tsx` | Extrai texto para `ObrigadoContent.tsx` (client component) |
| `app/fotos/page.tsx` | Consome `useLanguage()` (se tiver texto) |

---

## LanguageContext

```ts
type Locale = "pt-BR" | "es";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;   // dot-notation: t("nav.gifts")
}
```

- Na montagem do Provider, lê `localStorage.getItem("locale")`.
- Se encontrar valor válido (`"pt-BR"` ou `"es"`), usa-o e não mostra modal.
- Se não encontrar, define `showModal = true`.
- `setLocale` salva no localStorage e fecha o modal.
- `t()` percorre o objeto de traduções pelo caminho dot-notation e retorna a string. Retorna a chave se não encontrar (fail-safe visível em dev).

---

## Estrutura das traduções

```ts
{
  nav: { home, photos, gifts },
  hero: {
    tagline,
    date,
    venue,
    countdown: { days, hours, min, sec },
    ctaGifts,
    ctaPhotos
  },
  home: {
    event: { label, title, dateLabel, timeLabel, venueLabel },
    gifts: { label, title, description, cta }
  },
  gifts: {
    label, title, description, empty,
    contributed, contribute, goalReached
  },
  giftDetail: {
    back, progressLabel, remaining,
    form: { name, email, amount, amountHint, message, messagePlaceholder, submit, submitting, changeAmount, contributing }
  },
  payment: { processing, pay },
  thanks: { title, message, messageWithName, backToList, backToHome },
  footer: { text },
  modal: { title, subtitle, ptLabel, esLabel }
}
```

---

## Modal de boas-vindas

- Overlay semitransparente sobre toda a tela, `z-index` acima do Navbar.
- Caixa central com título bilíngue (ex: "Escolha seu idioma / Elige tu idioma").
- Dois botões grandes: `🇧🇷 Português` e `🇪🇸 Español`.
- Sem botão de fechar — a escolha é obrigatória.
- Após clicar: salva locale, fecha modal, página atualiza sem reload.

---

## Seletor de bandeiras no Navbar

- Desktop: ícones `🇧🇷` e `🇪🇸` no canto direito, após os links de navegação.
- Mobile: aparece dentro do menu hambúrguer aberto, abaixo dos links.
- Idioma ativo: `opacity-100`. Idioma inativo: `opacity-40`.
- Clique chama `setLocale()` — sem reload.

---

## Componentes a extrair (Server → Client)

Páginas que hoje são Server Components têm texto inline que precisam ser movidos para Client Components:

| Página | Novo client component |
|---|---|
| `app/page.tsx` | `components/HomeContent.tsx` |
| `app/lista/page.tsx` | `components/ListaContent.tsx` |
| `app/lista/[id]/page.tsx` | `components/GiftDetailContent.tsx` |
| `app/obrigado/page.tsx` | `components/ObrigadoContent.tsx` |

O Server Component continua responsável por buscar dados do Supabase e passá-los como props para o Client Component filho.

---

## Lista de presentes bilíngue (banco de dados)

A tabela `gifts` recebeu três novas colunas opcionais:

```sql
ALTER TABLE gifts
  ADD COLUMN name_es        text,
  ADD COLUMN description_es text,
  ADD COLUMN category_es    text;
```

### Regra de exibição (fallback)

Quando `locale === "es"`, o site exibe `name_es`, `description_es`, `category_es`.
Se o campo espanhol estiver vazio (`null`), cai de volta para o campo português (`name`, `description`, `category`).

```ts
function localizedGift(gift: Gift, locale: Locale) {
  if (locale === "es") {
    return {
      ...gift,
      name: gift.name_es ?? gift.name,
      description: gift.description_es ?? gift.description,
      category: gift.category_es ?? gift.category,
    };
  }
  return gift;
}
```

Esse helper fica em `lib/i18n/index.ts` e é chamado no Client Component que renderiza os cards/detalhes do presente.

### Painel admin

O formulário de criar/editar presente (`components/admin/GiftForm.tsx`) ganha uma seção "Español (opcional)" com os três campos extras. Os campos não são obrigatórios — o admin pode preencher depois.

---

## O que NÃO muda

- URLs (sem `/pt-BR/` ou `/es/`).
- Rotas e estrutura de arquivos de páginas.
- Lógica de pagamento, Supabase, Stripe.
- Painel admin (exceto GiftForm que ganha campos opcionais em espanhol).
- Tipos de dados no banco além das três novas colunas já aplicadas.
