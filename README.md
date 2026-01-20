# Landing Page - Escritório de Advocacia

Uma landing page moderna e profissional desenvolvida para escritórios de advocacia, com design responsivo e funcionalidades interativas.

## 📋 Sobre o Projeto

Esta landing page foi desenvolvida para apresentar os serviços de um escritório de advocacia de forma elegante e profissional. O site é totalmente responsivo, adaptando-se perfeitamente a dispositivos móveis, tablets e desktops.

## ✨ Funcionalidades

- **Design Responsivo**: Adaptação perfeita para todos os tamanhos de tela
- **Navegação Suave**: Scroll suave entre as seções
- **Menu Mobile**: Menu hamburguer para dispositivos móveis
- **Seções Completas**:
  - Hero com call-to-action
  - Serviços oferecidos (6 áreas de atuação)
  - Sobre o escritório com estatísticas
  - Equipe de advogados
  - Depoimentos de clientes
  - Blog com artigos recentes
  - FAQ (Perguntas Frequentes) com accordion
  - Formulário de contato funcional
- **Botão WhatsApp Flutuante**: Link direto para contato via WhatsApp
- **Animações**: Efeitos de animação ao fazer scroll
- **Validação de Formulário**: Validação de campos em tempo real
- **Sistema de Notificações**: Feedback visual ao enviar formulário
- **Blog Completo**: 3 artigos completos com páginas individuais
  - Artigo sobre formação de LLC
  - Artigo sobre leis de custódia infantil
  - Artigo sobre erros em contratos imobiliários
  - Design responsivo e profissional
  - Artigos relacionados em cada página

## 🚀 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização moderna com flexbox e grid
- **JavaScript**: Interatividade e animações
- **SVG**: Ícone do WhatsApp vetorizado

## 💻 Como Executar Localmente

### Pré-requisitos

Você precisa apenas de um navegador web moderno (Chrome, Firefox, Safari, Edge).

### Passos para executar

1. **Abra o arquivo index.html**

   Você pode simplesmente dar duplo clique no arquivo `index.html` ou usar um servidor local:

   **Opção 1 - Duplo Clique**
   - Navegue até a pasta do projeto
   - Dê duplo clique no arquivo `index.html`

   **Opção 2 - Live Server (VSCode)**
   - Abra a pasta no Visual Studio Code
   - Instale a extensão "Live Server"
   - Clique com botão direito no `index.html` > "Open with Live Server"

   **Opção 3 - Python HTTP Server**
   ```bash
   # Python 3
   python -m http.server 8000

   # Acesse: http://localhost:8000
   ```

   **Opção 4 - Node.js HTTP Server**
   ```bash
   npx http-server
   ```

## 🌐 Como Colocar no Ar (Deploy)

### Opção 1: Netlify (GRÁTIS)

1. **Acesse [Netlify](https://www.netlify.com)**
2. **Clique em "Add new site" > "Deploy manually"**
3. **Arraste a pasta do projeto** para a área indicada
4. **Pronto!** Seu site estará no ar em segundos com um domínio gratuito

### Opção 2: Vercel (GRÁTIS)

1. **Acesse [Vercel](https://vercel.com)**
2. **Faça login**
3. **Clique em "New Project"**
4. **Arraste a pasta do projeto** ou faça upload dos arquivos
5. **Clique em "Deploy"**
6. Site no ar em segundos!

### Opção 3: Hospedagem Tradicional (Paga)

1. **Contrate um plano de hospedagem** (ex: HostGator, Locaweb, UOL Host)
2. **Acesse o painel de controle** (cPanel, Plesk, etc.)
3. **Faça upload dos arquivos** via FTP ou File Manager:
   - index.html
   - style.css
   - script.js
4. **Acesse seu domínio**

**Upload via FTP:**
```
Host: ftp.seudominio.com.br
Usuário: seu-usuario
Senha: sua-senha
Pasta: public_html ou www
```

### Opção 4: Firebase Hosting (GRÁTIS)

1. **Instale o Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Faça login no Firebase**
   ```bash
   firebase login
   ```

3. **Inicialize o projeto**
   ```bash
   firebase init hosting
   ```

4. **Configure:**
   - Public directory: `.` (pasta atual)
   - Single-page app: `No`
   - Overwrite index.html: `No`

5. **Faça o deploy**
   ```bash
   firebase deploy
   ```

## 📁 Estrutura de Arquivos

```
landingPageTest/
│
├── index.html                  # Página principal (HTML)
├── style.css                   # Estilos (CSS)
├── script.js                   # Funcionalidades (JavaScript)
├── google-apps-script.js       # Código para colar no Google Apps Script
├── README.md                   # Documentação (este arquivo)
├── GOOGLE_SHEETS_SETUP.md      # Instruções detalhadas para Google Sheets
│
└── blog/                       # Pasta com artigos do blog
    ├── index.html              # Página de listagem de todos os artigos
    ├── blog-style.css          # Estilos para páginas de artigos
    ├── blog-listing.js         # JavaScript para filtros e paginação
    ├── llc-formation-2026.html # Artigo sobre formação de LLC
    ├── child-custody-laws.html # Artigo sobre custódia de crianças
    └── real-estate-mistakes.html # Artigo sobre erros imobiliários
```

## 📝 Sistema de Blog

### Página de Listagem Completa

O blog possui uma página dedicada (`blog/index.html`) que lista **TODOS** os artigos disponíveis:

**Funcionalidades:**
- ✅ Grid responsivo com todos os artigos
- ✅ **Filtros por categoria** (Corporate Law, Family Law, Real Estate, etc.)
- ✅ Sistema de paginação
- ✅ Botão "Ver Todos os Artigos" na landing page
- ✅ Contador de tempo de leitura
- ✅ Data de publicação
- ✅ Design consistente com a landing page

### Como Adicionar Mais Artigos

**Opção 1 - Criar Artigo Completo:**
1. Copie um arquivo existente (ex: `llc-formation-2026.html`)
2. Renomeie para o novo artigo
3. Edite o conteúdo
4. Adicione um card na `blog/index.html`

**Opção 2 - Adicionar Card Apenas:**
1. Abra `blog/index.html`
2. Copie um `<article class="blog-card-full">` existente
3. Edite: título, descrição, categoria, data
4. Defina `data-category` para filtros funcionarem
5. Coloque `href="#"` até criar a página completa

### Categorias Disponíveis

Use estes valores em `data-category`:
- `corporate` - Corporate Law
- `family` - Family Law
- `realestate` - Real Estate
- `criminal` - Criminal Defense
- `employment` - Employment Law

**Exemplo de card:**
```html
<article class="blog-card-full" data-category="corporate">
    <a href="seu-artigo.html" class="blog-card-link">
        <div class="blog-image-full">
            <div class="blog-placeholder">📚</div>
        </div>
        <div class="blog-content-full">
            <span class="blog-category">Corporate Law</span>
            <h3>Título do Seu Artigo</h3>
            <p>Descrição breve do artigo...</p>
            <div class="blog-meta-full">
                <span class="blog-date">📅 Data</span>
                <span class="blog-read-time">⏱️ X min read</span>
            </div>
        </div>
    </a>
</article>
```

## 📊 Configuração do Formulário com Google Sheets

O formulário de contato está configurado para salvar automaticamente os dados em uma planilha do Google Sheets!

### Como Funciona

Quando alguém preenche o formulário, os dados são enviados para o Google Sheets via Google Apps Script e salvos automaticamente em uma planilha com:
- ✅ Nome
- ✅ Email
- ✅ Telefone
- ✅ Serviço de interesse
- ✅ Mensagem
- ✅ Data e hora do envio

### Configurar em 3 Passos

1. **Criar uma planilha** no Google Sheets
2. **Configurar o Apps Script** (código fornecido)
3. **Colar a URL** no arquivo `script.js`

**📖 Instruções completas**: Veja o arquivo `GOOGLE_SHEETS_SETUP.md` para o passo a passo detalhado com prints e explicações.

### Vantagens

- ✅ **100% Gratuito** (até 20.000 envios/dia)
- ✅ **Sem backend necessário**
- ✅ **Dados salvos automaticamente**
- ✅ **Fácil de visualizar e exportar**
- ✅ **Pode enviar emails de notificação**
- ✅ **Totalmente seguro** (HTTPS + conta Google)

## 🎨 Personalização

### Alterar Cores

Edite as variáveis CSS no arquivo `style.css` (linhas 7-16):

```css
:root {
    --primary-color: #1a365d;      /* Azul escuro principal */
    --secondary-color: #c5a572;    /* Dourado/Bege */
    --text-dark: #2d3748;          /* Texto escuro */
    --text-light: #718096;         /* Texto claro */
    --bg-light: #f7fafc;           /* Fundo claro */
    --white: #ffffff;              /* Branco */
}
```

### Alterar Conteúdo

- **Textos**: Edite diretamente no arquivo `index.html`
- **Imagens**: Substitua os placeholders por imagens reais
- **Serviços**: Adicione ou remova cards na seção de serviços
- **Equipe**: Adicione mais membros copiando a estrutura `.team-member`

### Configurar WhatsApp

No arquivo `index.html`, localize o botão WhatsApp e altere o número:

```html
<a href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta">
```

Substitua `5511999999999` pelo número no formato internacional:
- `55` = Código do Brasil
- `11` = DDD
- `999999999` = Número do telefone

### Conectar Formulário a um Backend

✅ **JÁ IMPLEMENTADO**: O formulário está configurado para salvar dados no **Google Sheets**!

📖 Para ativar, siga as instruções em: **`GOOGLE_SHEETS_SETUP.md`**

**Outras opções disponíveis:**

**Opção 1 - Google Sheets (JÁ CONFIGURADO - RECOMENDADO):**
- 100% gratuito
- Salva dados em planilha
- Pode enviar emails de notificação
- Veja `GOOGLE_SHEETS_SETUP.md`

**Opção 2 - Formspree:**
```html
<form action="https://formspree.io/f/seu-id" method="POST">
```

**Opção 3 - EmailJS:**
1. Crie conta em [EmailJS](https://www.emailjs.com)
2. Configure um template
3. Adicione o código JavaScript fornecido

**Opção 4 - Backend próprio:**
- PHP + PHPMailer
- Node.js + Nodemailer
- Python + Flask/Django

## 🔧 Manutenção e Atualizações

### Adicionar Novos Artigos no Blog

1. Copie a estrutura de um card existente em `index.html`
2. Altere o conteúdo (título, categoria, texto, data)
3. Salve e faça upload

### Adicionar Novas Perguntas no FAQ

1. Localize a seção FAQ no `index.html`
2. Copie a estrutura `.faq-item`
3. Altere a pergunta e resposta
4. Salve o arquivo

## 📱 Compatibilidade

- ✅ Google Chrome (últimas versões)
- ✅ Firefox (últimas versões)
- ✅ Safari (últimas versões)
- ✅ Microsoft Edge (últimas versões)
- ✅ Dispositivos móveis (iOS e Android)

## 📊 Performance

- Carregamento rápido (sem dependências externas)
- Otimizado para SEO
- Imagens em formato de placeholder (substitua por imagens otimizadas)
- Código limpo e comentado

## 🔒 Segurança

- Validação de formulário no frontend
- Recomenda-se adicionar validação no backend
- Proteção contra spam (considere adicionar reCAPTCHA)

## 📝 Próximos Passos Recomendados

1. **⭐ Configurar Google Sheets** - Siga `GOOGLE_SHEETS_SETUP.md` (5 minutos)
2. **Configurar número do WhatsApp** - Altere no botão flutuante
3. **Adicionar imagens reais** aos placeholders
4. **Adicionar Google Analytics** para monitorar visitantes
5. **Implementar reCAPTCHA** no formulário (proteção contra spam)
6. **Adicionar meta tags** de SEO e Open Graph
7. **Criar páginas internas** para os artigos do blog
8. **Adicionar certificado SSL** (HTTPS) - muitos hosts oferecem gratuitamente
9. **Personalizar cores e textos** conforme sua marca

## 🆘 Suporte e Dúvidas

Para dúvidas sobre implementação:
- Consulte a documentação dos serviços de hospedagem
- Verifique os comentários no código
- Teste sempre em ambiente local antes de fazer deploy

## 📄 Licença

Este projeto foi desenvolvido para uso livre. Sinta-se à vontade para modificar e adaptar às suas necessidades.

---

**Desenvolvido com HTML, CSS e JavaScript puro - Sem frameworks ou bibliotecas externas**

Última atualização: Janeiro 2026
