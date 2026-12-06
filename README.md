# Claudio Design Black

Site da **Claudio Design Black Barber Shop** (Santos, SP), feito em Next.js com exportação estática para Cloudflare Pages.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Alterar dados do negócio

Edite o arquivo **`lib/config.ts`**. Lá ficam:

- nome, lema, cidade e textos
- serviços e preços
- planos do Clube Claudio Design Black
- horários e localização
- URL do CashBarber
- WhatsApp (deixe `whatsapp: ""` até ter o número)
- prova social (avaliações / anos em Santos)
- flags `illustrative` do que ainda é referência

## Desligar o modo prévia

No `lib/config.ts`, mude:

```ts
preview: false,
```

Isso remove a faixa do topo e libera indexação nos buscadores (`robots`).

## Mostrar preços e horários

Enquanto `hideIllustrative` estiver `true`, o site esconde preços, horários e o selo “Aberto agora”. Quando tiver os dados reais:

```ts
hideIllustrative: false,
```

## Publicar no Cloudflare Pages

1. Conecte este repositório no Cloudflare Pages.
2. Configure:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
3. Deploy.

Build local (gera a pasta `out`):

```bash
npm run build
```

## Ativar WhatsApp depois

No `lib/config.ts`:

```ts
whatsapp: "5513999999999", // DDI + DDD + número, só dígitos
```

Os botões de WhatsApp aparecem automaticamente quando o campo não está vazio.
