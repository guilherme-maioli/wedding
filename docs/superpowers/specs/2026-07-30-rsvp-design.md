# Design: Confirmação de Presença (RSVP)

**Data:** 2026-07-30  
**Escopo:** Módulo completo de RSVP — página pública + painel admin  
**Fora do escopo:** notificações por email/WhatsApp, edição de confirmação pelo convidado

---

## Objetivo

Permitir que o casal gerencie a lista de convidados no admin e que cada convidado confirme presença na página pública, informando quais pessoas do grupo virão e um telefone de contato.

---

## Banco de Dados

### Tabela `guests`

```sql
create table guests (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  companions_count integer not null default 0,
  created_at timestamp with time zone default now()
);
```

- `companions_count` = número total de pessoas do grupo (incluindo o titular). Ex: "Carlos e esposa" → 2.

### Tabela `rsvp_confirmations`

```sql
create table rsvp_confirmations (
  id uuid default gen_random_uuid() primary key,
  guest_id uuid references guests(id) on delete cascade,
  confirmed_names text[] not null,
  phone text not null,
  confirmed_count integer not null,
  created_at timestamp with time zone default now()
);
```

- `confirmed_names`: array com o nome de cada pessoa confirmada.
- `confirmed_count`: pode ser menor que `companions_count` (confirmação parcial).
- Cada `guest_id` pode ter no máximo **uma** confirmação (checado via API antes de inserir).

### RLS

| Tabela | SELECT | INSERT | UPDATE/DELETE |
|---|---|---|---|
| `guests` | público | autenticado (admin) | autenticado (admin) |
| `rsvp_confirmations` | público | via API route (service role) | — |

---

## Data Limite

**02 de agosto de 2027** (2 meses antes do casamento em 02/10/2027).

A página pública verifica `new Date() > new Date("2027-08-02")` no cliente. Se encerrado, esconde o formulário e exibe mensagem de encerramento em PT-BR e ES.

---

## Página pública `/confirmacao`

### Rota

`app/confirmacao/page.tsx` — Server Component mínimo com metadata; conteúdo em `components/RsvpFlow.tsx` (`"use client"`).

### Fluxo de 3 etapas (estado local no `RsvpFlow`)

**Etapa 1 — Busca**

- Campo de texto com debounce de 300ms.
- Dispara após ≥ 2 caracteres: `GET /api/rsvp/search?q=termo`.
- A API route faz `ilike '%termo%'` em `guests.name` e LEFT JOIN com `rsvp_confirmations` para saber quem já confirmou.
- Resultado: lista de cards. Cada card mostra:
  - Nome do titular
  - "X pessoas" (companions_count)
  - Badge "Já confirmado ✓" se já existe confirmação — item não é clicável
- Se nenhum resultado: mensagem "Nome não encontrado. Entre em contato com o casal."
- Nenhum resultado enquanto o campo está vazio.

**Etapa 2 — Quantas pessoas virão + telefone**

- Seletor numérico: mínimo 1, máximo `companions_count` do grupo selecionado.
- Campo de telefone obrigatório.
- Botão "Próximo →".

**Etapa 3 — Nomes dos confirmados**

- Um campo de texto por pessoa confirmada (quantidade definida na etapa 2).
- Primeiro campo pré-preenchido com o nome do titular (editável).
- Labels: "Convidado 1", "Convidado 2", etc.
- Botão "Confirmar presença".
- POST para `/api/rsvp` com `{ guestId, confirmedNames, phone, confirmedCount }`.
- Após sucesso: tela de agradecimento com resumo (nomes + telefone).

### Tratamento de erros

- Se guest já confirmado ao tentar enviar (race condition): mensagem "Esta confirmação já foi registrada."
- Se API retornar erro: mensagem genérica visível abaixo do botão.

---

## API Routes

### `GET /api/rsvp/search?q=termo`

```ts
// Retorno
[{
  id: string;
  name: string;
  companions_count: number;
  already_confirmed: boolean;
}]
```

Usa `supabaseAdmin()` para fazer:
```sql
SELECT g.*, (r.id IS NOT NULL) AS already_confirmed
FROM guests g
LEFT JOIN rsvp_confirmations r ON r.guest_id = g.id
WHERE g.name ILIKE '%termo%'
ORDER BY g.name
LIMIT 10;
```

### `POST /api/rsvp`

Body: `{ guestId, confirmedNames: string[], phone, confirmedCount }`

Validações:
1. Todos os campos presentes.
2. `confirmedCount` entre 1 e `guests.companions_count`.
3. `confirmedNames.length === confirmedCount`.
4. Nenhuma confirmação existente para `guestId` (evita duplicatas).

Usa `supabaseAdmin()` para inserir em `rsvp_confirmations`.

---

## Painel admin `/admin/convidados`

### Rota

`app/admin/(protected)/convidados/page.tsx` — Server Component.

### Layout

**Cards de resumo no topo (3):**
- Total de vagas cadastradas
- Vagas confirmadas
- Vagas pendentes

**Tabela de convidados:**

| Nome | Vagas | Status | Confirmados | Ações |
|---|---|---|---|---|
| Carlos Maioli | 2 | Confirmado ✓ | 2/2 | ver · editar · excluir |
| Felipe Francisco | 3 | Pendente | — | editar · excluir |

- Ao clicar em "ver" (só aparece para confirmados): expande inline com nomes, telefone e data.
- "Editar": abre modal para alterar nome e número de vagas.
- "Excluir": exclui o convidado (e a confirmação em cascata, se houver).

### Componentes admin

- `components/admin/GuestForm.tsx` — modal de criar/editar (client component)
- `components/admin/DeleteGuestButton.tsx` — botão de excluir com confirmação (client component)
- `components/admin/GuestDetail.tsx` — expansão inline com dados da confirmação (client component)

### Menu admin

`app/admin/(protected)/layout.tsx` recebe link "Convidados" no nav.

---

## Internacionalização

Chaves adicionadas em `lib/i18n/pt-BR.ts` e `lib/i18n/es.ts` sob namespace `rsvp`:

```ts
rsvp: {
  pageTitle: "Confirmação de Presença",
  pageSubtitle: "...",
  searchPlaceholder: "Digite seu nome...",
  searchMinChars: "Digite ao menos 2 letras para buscar",
  people: "pessoa(s)",
  alreadyConfirmed: "Já confirmado ✓",
  notFound: "Nome não encontrado. Entre em contato com o casal.",
  step2Title: "Quantas pessoas virão?",
  phoneLabel: "Telefone de contato *",
  next: "Próximo →",
  step3Title: "Nome de cada convidado",
  guestLabel: "Convidado",
  confirmButton: "Confirmar presença",
  successTitle: "Presença confirmada!",
  successMessage: "Obrigado, {name}! Sua confirmação foi registrada.",
  closed: "O prazo de confirmação encerrou em 02/08/2027.",
  alreadyConfirmedError: "Esta confirmação já foi registrada.",
  genericError: "Erro ao confirmar. Tente novamente.",
}
```

---

## Novos tipos em `lib/types.ts`

```ts
export interface Guest {
  id: string;
  name: string;
  companions_count: number;
  created_at: string;
}

export interface RsvpConfirmation {
  id: string;
  guest_id: string;
  confirmed_names: string[];
  phone: string;
  confirmed_count: number;
  created_at: string;
}

export interface GuestWithConfirmation extends Guest {
  confirmation: RsvpConfirmation | null;
}
```

---

## Navbar pública

Link "Confirmar presença" / "Confirmar asistencia" adicionado à lista de links do `Navbar.tsx` e nas chaves de tradução em `nav`.

---

## SQL para aplicar no Supabase

```sql
-- Tabela de convidados
create table guests (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  companions_count integer not null default 1,
  created_at timestamp with time zone default now()
);

-- Tabela de confirmações
create table rsvp_confirmations (
  id uuid default gen_random_uuid() primary key,
  guest_id uuid references guests(id) on delete cascade,
  confirmed_names text[] not null,
  phone text not null,
  confirmed_count integer not null,
  created_at timestamp with time zone default now()
);

-- RLS
alter table guests enable row level security;
alter table rsvp_confirmations enable row level security;

create policy "guests_select_public" on guests
  for select using (true);

create policy "guests_all_authenticated" on guests
  for all using (auth.role() = 'authenticated');

create policy "rsvp_select_public" on rsvp_confirmations
  for select using (true);
-- INSERT via service role (API route) — bypassa RLS automaticamente
```

---

## O que NÃO muda

- Fluxo de pagamento/presentes (completamente independente).
- Schema das tabelas `gifts` e `contributions`.
- Autenticação admin.
