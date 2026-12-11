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

## Assets integrados
As artes fornecidas pelo autor estão organizadas em `public/images/`:
- `atlas/mapa-mundi-aethrion.webp` — mapa-múndi clicável.
- `atlas/continentes/vardhena.webp` e `eryndor.webp` — cartas continentais.
- `heraldica/estandarte-mortis-aurea.png` — estandarte imperial usado na abertura.
- `livro/capa-frontal.png` e `capa-completa.png` — capas do Livro I.
- `personagens/*.webp` — retratos individuais usados no arquivo de personagens.

Os registros de localidades e personagens permanecem limitados ao conteúdo confirmado pelo autor. Novos detalhes serão adicionados conforme o cânone for enviado.

## Amazon
CTA configurado para: https://www.amazon.com.br/dp/B0HV6X9HLR

## Direção visual
Obsidiana, ouro envelhecido, mar profundo, pergaminho e luz cinematográfica. Interface responsiva, acessível por teclado e compatível com `prefers-reduced-motion`.
