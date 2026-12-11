# Universo Aethrion

Experiência digital cinematográfica para o universo literário **Crônicas do Negro e do Dourado**.

## Stack
- Astro (site estático, conteúdo-first)
- TypeScript
- CSS próprio com tokens de design
- JavaScript progressivo para atlas, navegação e interações
- GSAP planejado para uma segunda etapa de motion mais avançado

## Desenvolvimento
```bash
npm install
npm run dev
npm run check
npm run build
```

## Conteúdo e cânone
O conteúdo inicial está centralizado em `src/data/world.ts`. Apenas informações confirmadas nos materiais fornecidos são tratadas como cânone. Lacunas são marcadas como conteúdo a confirmar.

## Assets pendentes de integração
Os mapas e retratos anexados pelo autor ainda precisam ser exportados para `public/images/` com os nomes indicados em `src/data/world.ts`. Até lá, as páginas usam fundos atmosféricos e estados de fallback, sem apresentar imagens genéricas como retratos canônicos.

## Amazon
CTA configurado para: https://www.amazon.com.br/dp/B0HV6X9HLR

## Direção visual
Obsidiana, ouro envelhecido, mar profundo, pergaminho e luz cinematográfica. Interface responsiva, acessível por teclado e compatível com `prefers-reduced-motion`.
