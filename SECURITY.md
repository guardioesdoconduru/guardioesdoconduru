# Política de Segurança — Guardiões do Conduru

## Contato Oficial para Segurança e Privacidade (LGPD)

Para relatar vulnerabilidades técnicas, solicitações relacionadas à proteção de dados pessoais (LGPD) ou incidentes envolvendo a marca **Guardiões do Conduru**, entre em contato exclusivamente pelo canal oficial:

- **E-mail:** `info@guardioesdoconduru.com`

Solicitações válidas recebem análise prioritária sem divulgação pública prematura até a mitigação completa.

---

## Diretrizes de Segurança do Repositório e Publicação

1. **Zero Segredos & Dados Sensíveis:**
   - É estritamente proibido versionar chaves privadas, tokens, arquivos `.env`, credenciais, documentos civis (CPF/RG), PDFs de pedigree, endereços completos de portaria rural, coordenadas GPS ou números completos de microchip (15 dígitos).
2. **Higiene de Mídia (Zero EXIF/GPS):**
   - Todas as fotografias publicadas em `assets/img/web/` devem passar por conversão com remoção integral de metadados EXIF, IPTC e XMP antes do commit.
3. **Política de Segurança de Conteúdo (CSP) Estrita:**
   - O arquivo `_headers` impõe `default-src 'self'`, `script-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` e `Strict-Transport-Security`.
   - Não é permitido introduzir blocos `<style>`, atributos `style="..."` nem blocos `<script>` executáveis inline nos arquivos HTML (`<script type="application/ld+json">` é exclusivamente dado estruturado não executável).
4. **Validação Contínua:**
   - Todo Pull Request para `main` é auditado automaticamente pelo workflow `.github/workflows/ci.yml`.
