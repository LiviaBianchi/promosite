# Promo & Beauty

Site estático, em português, com o convite do grupo de WhatsApp, vitrine de achados (Amazon, Mercado Livre e Shopee), dados da empresa, contato, política de privacidade e termos. Não requer instalação de dependências nem etapa de build.

A vitrine "Achados de hoje" lê `ofertas.json`, com produtos e links de afiliado gerados a partir do AfiliXy (fluxo `promoebeauty-geral` e API de afiliados da Shopee). Para atualizar a vitrine, substitua o arquivo.

## Publicação

Importe o repositório na Vercel, selecione o preset **Other** e mantenha a raiz do repositório como diretório do projeto. O arquivo `vercel.json` habilita URLs sem extensão. Vincule `promoebeauty.com.br` ao projeto e aplique os registros informados pela Vercel no DNS autoritativo.

## URLs para a Meta

- Site institucional: https://promoebeauty.com.br/
- Política de privacidade: https://promoebeauty.com.br/privacidade
- Instruções de exclusão de dados: https://promoebeauty.com.br/privacidade#exclusao-de-dados
- Termos de uso: https://promoebeauty.com.br/termos

O Pixel existente da Promo & Beauty fica condicionado à aceitação de cookies e carrega somente no domínio de produção. O evento `Lead` indica um clique no convite do WhatsApp.
