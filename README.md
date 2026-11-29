# Guardiões do Conduru — Website Oficial

> **Criação Especializada de Fila Brasileiro · Canil Registrado CBKC 94638 · FCI 439/26**  
> Domínio canônico: [`https://guardioesdoconduru.com/`](https://guardioesdoconduru.com/)  
> Região: Aritaguá, Ilhéus — Bahia · Região da Lagoa Encantada e Serra do Conduru

---

## Visão do Projeto

Website institucional *One-Page* editorial (*quiet luxury*) desenvolvido com arquitetura estática de alta performance (**zero-build**), foco em acessibilidade **WCAG 2.2 AA**, SEO técnico estruturado (`Schema.org` `@graph` + `FAQPage`) e conformidade jurídica (**LGPD**, **CDC** e **Decreto nº 7.962/2013**).

### Arquitetura de Produção

```text
premium-site/
├── .github/workflows/ci.yml   # Validação automatizada (links, JSON-LD, CSP e higiene)
├── assets/
│   ├── css/main.css           # Sistema visual editorial completo (sem CSS inline no HTML)
│   ├── js/main.js             # Interações acessíveis (defer, sem JS inline no HTML)
│   └── img/web/               # Mídias AVIF + WebP responsivas (sem EXIF/GPS), OG JPG e favicon SVG
├── _headers                   # Hardening Cloudflare Pages (CSP estrita, HSTS, cache)
├── CHANGELOG.md               # Registro de versões
├── index.html                 # One-Page principal (7 blocos + JSON-LD @graph)
├── privacidade.html           # Política de Privacidade (LGPD — Cenário A)
├── README.md                  # Documentação técnica e governança
├── robots.txt                 # Diretivas de rastreamento
├── SECURITY.md                # Política de segurança e divulgação responsável
├── sitemap.xml                # Mapa canônico de URLs
└── termos.html                # Termos de Uso & Condições Gerais (CDC)
```

---

## Preview Local

Como o projeto utiliza HTML5, CSS3 e JavaScript ES6+ puros sem etapa de compilação (*zero-build*), basta servir a pasta raiz com qualquer servidor HTTP estático:

```bash
# Opção 1 — Servidor estático simples
npx serve .

# Opção 2 — Emulador local completo do Cloudflare Pages (inclui _headers)
npx wrangler pages dev .
```

---

## Governança Git & Fluxo de Deploy

1. **Branches de trabalho:** Toda evolução, ajuste editorial ou atualização de mídia do plantel deve ser aberta em branch `preview/*` (ex.: `preview/fotos-jamal`).
2. **Pull Request & CI obrigatório:** Abrir PR para `main`. O workflow `.github/workflows/ci.yml` verifica automaticamente integridade de imagens `.avif`/`.webp`/`.jpg`/`.svg`, validade de `JSON-LD`, presença de `_headers`/`robots.txt`/`sitemap.xml` e bloqueio a inline CSS/JS ou dados sensíveis.
3. **Deploy automático:** O merge aprovado em `main` aciona a publicação automática no **Cloudflare Pages** servindo diretamente a raiz deste repositório.

---

## Diretrizes Permanentes de Segurança & Conteúdo

- **Imagens responsivas:** Todo ativo fotográfico utiliza `<picture>` com **AVIF** primeiro, fallback **WebP** (`srcset`/`sizes`) e `width`/`height` explícitos, com 100% dos metadados EXIF/GPS removidos.
- **Privacidade do plantel e patrimonial:** É estritamente proibido publicar números completos de microchip (15 dígitos), PDFs de pedigree, coordenadas GPS ou endereço específico da portaria rural.
- **Transparência comercial (CDC art. 37):** Exemplares sem fotografia oficial confirmada exibem obrigatoriamente legenda ostensiva de modelo ilustrativo por IA até a substituição pelas fotos definitivas.
- **Zero código inline:** Nenhum arquivo HTML pode conter `<style>`, atributo `style="..."` ou `<script>` executável inline, preservando `script-src 'self'` em `_headers`.
