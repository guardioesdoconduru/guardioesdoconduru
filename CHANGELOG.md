# Changelog — Guardiões do Conduru

## [2026-11-30] Nova versão do site (design Lagoa + conteúdo verificado)
- Novo index.html sobre o design system Lagoa Encantada, com conteúdo verificado (Padrão FCI nº 225, CBKC).
- Versão em inglês em /en/ com hreflang pt-BR / en / x-default; sitemap atualizado.
- Busca no site (PT/EN), menu editorial com seletor PT | EN, galeria com teclado e gestos.
- Plantel 4×2, FAQ com 11 perguntas e schema FAQPage; favicons e logos em /brand/.
- CI reescrito para a nova estrutura (CSP sem inline, sem innerHTML, referências locais, JSON-LD/FAQ, hreflang).


Todas as alterações relevantes do website de produção serão documentadas neste arquivo.

O formato segue a convenção [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e [Versionamento Semântico](https://semver.org/lang/pt-BR/).

---

## [1.0.0] — 2026-11-29

### Adicionado
- Lançamento da nova arquitetura editorial *One-Page* (`index.html`) alinhada à identidade **Guardiões do Conduru** (Registro `CBKC 94638 · FCI 439/26`).
- Suporte completo a imagens responsivas `<picture>` com **AVIF** prioritário e fallback **WebP** (`-800`/`-1600` no Hero e CTA; `-640`/`-1200` no Território, Raça & Saúde, Plantel e Galeria), além de `preload` `fetchpriority="high"` para o Hero e `og-guardioes-do-conduru.jpg` (`1200×630`).
- Grade interativa **O Plantel** (8 exemplares CBKC/FCI) com filtros por sexo e pelagem (`Todos`, `Machos`, `Fêmeas`, `Baio`, `Dourado`, `Tigrado`, `Preto`) e selo obrigatório de transparência nos 3 modelos provisórios ilustrativos por IA (**Jamal**, **Alkebulan**, **Bagheera**).
- Carrossel editorial infinito e Lightbox acessível (navegação por teclado, swipe, miniaturas `-640`, contador e restauração de foco) utilizando exclusivamente as 9 fotografias reais confirmadas do plantel.
- Seção **A Raça, Família, Genética & Saúde** conforme Padrão Oficial FCI nº 225 / CBKC (temperamento familiar, cuidado com visitantes, faixas oficiais de porte/peso e protocolo CBRV/ABRV).
- Seção **Curadoria & Logística Nacional** com destaque para **Lista de Espera Prioritária & Reserva**, critério territorial contra apartamentos e etapas de entrega no Brasil.
- Seção **FAQ** com 9 perguntas e respostas espelhadas 1:1 com dados estruturados `JSON-LD` (`@graph`: `WebSite`, `Organization`/`LocalBusiness` e `FAQPage`).
- Páginas legais dedicadas: `/privacidade.html` (LGPD — Cenário A sem rastreadores de terceiros) e `/termos.html` (CDC / Decreto nº 7.962/2013, incluindo art. 49 aplicado a animais vivos).
- Hardening web (`_headers` com CSP estrita `script-src 'self'`, HSTS, `X-Frame-Options: DENY`), `favicon.svg`, `robots.txt`, `sitemap.xml`, `README.md`, `SECURITY.md` e pipeline CI em `.github/workflows/ci.yml`.
