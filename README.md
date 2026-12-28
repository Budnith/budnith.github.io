# thiagobudni.com.br

Site pessoal de Thiago Budni, assessor de investimentos da Evyan Investimentos (credenciada ao Safra Invest).
Site estático: HTML, CSS e JavaScript puros, sem etapa de build.

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | Página inicial |
| `internacional.html` | Página de investimentos internacionais |
| `privacidade.html` | Política de Privacidade (LGPD) |
| `404.html` | Página de erro para endereços inexistentes |
| `style.css` | Estilos de todas as páginas |
| `script.js` | Interações da página inicial (painel do plano, teste, livro 3D, celular, formulário) |
| `pagina.js` | Interações das páginas internas (menu e botão flutuante) |
| `img/` | Fotos, logos, selos, capa do livro e imagem de compartilhamento (`og-thiago-budni.jpg`) |
| `netlify.toml` | Configuração do Netlify (cabeçalhos de segurança e cache) |
| `robots.txt`, `sitemap.xml` | Indexação no Google |

## Publicação recomendada: GitHub + Netlify

O formulário de contato usa **Netlify Forms** (`name="contato"`). Ele só funciona com o site hospedado no Netlify.

1. Crie um repositório no GitHub (pode ser privado) e envie todos estes arquivos para a raiz dele.
2. No Netlify: **Add new site > Import an existing project > GitHub**, escolha o repositório.
   - Build command: deixe em branco
   - Publish directory: `.`
3. Em **Forms**, confirme que o formulário "contato" apareceu e ative a notificação por e-mail
   (Site configuration > Notifications > Form submission notifications).
4. Em **Domain management**, adicione `thiagobudni.com.br` e `www.thiagobudni.com.br`.
5. No Registro.br, aponte o DNS (só depois da aprovação do compliance):
   - `A` em `@` para `75.2.60.5`
   - `CNAME` em `www` para `<nome-do-site>.netlify.app`
6. Ative o HTTPS no Netlify (Let's Encrypt, automático).

A partir daí, cada alteração enviada ao GitHub atualiza o site sozinha.

## Alternativa: GitHub Pages

Funciona, mas **o formulário de contato não envia mensagens** no GitHub Pages
(WhatsApp, e-mail e os demais botões continuam funcionando).
Se usar: Settings > Pages > Deploy from a branch > `main` / `root`, e em Custom domain informe `thiagobudni.com.br`.

## Compliance

Antes de publicar ou alterar textos, envie para o compliance da Evyan.
Regras seguidas no conteúdo: sem promessa de rentabilidade, sem os termos "gestão", "gestor" ou "consultoria" para a atividade do assessor,
reconhecimentos atribuídos ao escritório, dados de terceiros sempre com fonte e disclaimer oficial Evyan/Safra no rodapé.
