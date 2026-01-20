# 📊 Configuração do Google Sheets para Formulário de Contato

Este guia mostra como configurar o Google Sheets para receber automaticamente os dados do formulário de contato da landing page.

## 🎯 O que você vai conseguir

Quando alguém preencher o formulário, os dados serão automaticamente salvos em uma planilha Google Sheets com:
- Nome
- Email
- Telefone
- Serviço de interesse
- Mensagem
- Data e hora do envio

## 📋 Passo a Passo

### 1️⃣ Criar uma Planilha no Google Sheets

1. Acesse [Google Sheets](https://sheets.google.com)
2. Clique em **+ Blank** (Nova planilha em branco)
3. Renomeie a planilha para: `Contatos - Landing Page`
4. Na primeira linha, adicione os seguintes cabeçalhos (cada um em uma coluna):

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| **Nome** | **Email** | **Telefone** | **Serviço** | **Mensagem** | **Data/Hora** |

### 2️⃣ Abrir o Editor de Apps Script

1. Na planilha criada, clique em **Extensões** (menu superior)
2. Clique em **Apps Script**
3. Uma nova aba será aberta com o editor de código

### 3️⃣ Colar o Código do Apps Script

1. **Apague** todo o código que aparecer no editor (normalmente tem uma função `myFunction()`)

2. **Abra** o arquivo `google-apps-script.js` na pasta do projeto e **copie todo o conteúdo**

   OU

   **Cole** o código abaixo:

```javascript
// Configuração do Google Apps Script para receber dados do formulário

function doPost(e) {
  try {
    // Abre a planilha ativa
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Parse dos dados recebidos
    var data = JSON.parse(e.postData.contents);

    // Adiciona uma nova linha com os dados
    sheet.appendRow([
      data.name,
      data.email,
      data.phone,
      data.service,
      data.message,
      data.timestamp
    ]);

    // Retorna sucesso
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'message': 'Dados salvos com sucesso!'
    }))
    .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Retorna erro caso algo dê errado
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'error',
      'message': error.toString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
  }
}

// Função de teste (opcional - pode deletar se quiser)
function doGet(e) {
  return ContentService.createTextOutput("Google Apps Script está funcionando!");
}
```

3. Clique em **💾 Salvar** (ou Ctrl+S / Cmd+S)
4. Dê um nome ao projeto, por exemplo: `FormularioContato`

### 4️⃣ Implantar como Web App

1. No editor do Apps Script, clique em **Implantar** > **Nova implantação**

2. Clique no ícone de engrenagem ⚙️ ao lado de "Selecionar tipo"

3. Selecione **Aplicativo da Web**

4. Configure as seguintes opções:

   - **Descrição**: `API Formulário de Contato` (ou qualquer nome)
   - **Executar como**: `Eu (seu-email@gmail.com)`
   - **Quem tem acesso**: Selecione **Qualquer pessoa**

   ⚠️ **IMPORTANTE**: Certifique-se de selecionar "Qualquer pessoa" para que o formulário funcione

5. Clique em **Implantar**

6. Uma janela de **autorização** vai aparecer:
   - Clique em **Autorizar acesso**
   - Escolha sua conta Google
   - Clique em **Avançado**
   - Clique em **Acessar [nome do projeto] (não seguro)**
   - Clique em **Permitir**

7. Após a autorização, você verá uma tela com a **URL do aplicativo da Web**

8. **COPIE** a URL que aparece (ela será algo como):
   ```
   https://script.google.com/macros/s/AKfycbx.../exec
   ```

### 5️⃣ Configurar a URL no código JavaScript

1. Abra o arquivo `script.js` do seu projeto

2. Na linha 6, substitua `COLE_AQUI_A_URL_DO_SEU_GOOGLE_APPS_SCRIPT` pela URL que você copiou:

   **ANTES:**
   ```javascript
   const GOOGLE_SCRIPT_URL = 'COLE_AQUI_A_URL_DO_SEU_GOOGLE_APPS_SCRIPT';
   ```

   **DEPOIS:**
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx.../exec';
   ```

3. Salve o arquivo `script.js`

### 6️⃣ Testar o Formulário

1. Abra o arquivo `index.html` no navegador
2. Role até a seção de **Contato**
3. Preencha o formulário com dados de teste
4. Clique em **Send Message**
5. Você deve ver a mensagem: "✅ Mensagem enviada com sucesso!"
6. Volte para sua planilha do Google Sheets
7. Atualize a página (F5)
8. Os dados devem aparecer em uma nova linha! 🎉

## 🔧 Solução de Problemas

### Problema: "Configure a URL do Google Sheets no script.js"
**Solução**: Você não configurou a URL do Google Apps Script. Volte ao passo 5️⃣.

### Problema: Os dados não aparecem na planilha
**Solução**:
1. Verifique se copiou a URL correta (deve terminar com `/exec`)
2. Verifique se autorizou corretamente o script (passo 4️⃣, item 6)
3. Verifique se selecionou "Qualquer pessoa" no acesso (passo 4️⃣, item 4)
4. Abra o console do navegador (F12) e veja se há erros

### Problema: Preciso atualizar o script
**Solução**:
1. Faça as alterações no código do Apps Script
2. Clique em **Implantar** > **Gerenciar implantações**
3. Clique no ícone de lápis ✏️ ao lado da implantação ativa
4. Em "Versão", selecione **Nova versão**
5. Clique em **Implantar**

### Problema: Erro de CORS
**Solução**: O código já está configurado com `mode: 'no-cors'`. Isso é normal e funciona corretamente.

## 📊 Personalizações Possíveis

### Adicionar notificação por email

Adicione este código no Apps Script, **após** a linha `sheet.appendRow([...])`:

```javascript
// Enviar email de notificação
MailApp.sendEmail({
  to: "seu-email@gmail.com",
  subject: "Novo contato da Landing Page",
  body: `
    Nome: ${data.name}
    Email: ${data.email}
    Telefone: ${data.phone}
    Serviço: ${data.service}
    Mensagem: ${data.message}
    Data: ${data.timestamp}
  `
});
```

### Adicionar mais campos

1. No `index.html`, adicione o novo campo no formulário
2. No `script.js`, adicione o novo campo em `formData`
3. No Google Sheets, adicione uma nova coluna
4. No Apps Script, adicione `data.novoCampo` no `sheet.appendRow([...])`

### Formatar automaticamente a planilha

Adicione no Apps Script:

```javascript
// Formatar cabeçalhos (negrito e cor de fundo)
var headerRange = sheet.getRange(1, 1, 1, 6);
headerRange.setFontWeight("bold");
headerRange.setBackground("#4285f4");
headerRange.setFontColor("#ffffff");

// Auto-ajustar largura das colunas
sheet.autoResizeColumns(1, 6);
```

## 🔐 Segurança

- ✅ O Google Apps Script funciona via HTTPS (seguro)
- ✅ Apenas você tem acesso à planilha
- ✅ Os dados ficam na sua conta Google
- ⚠️ Não exponha a URL do script publicamente (ela já está no código JavaScript do site)
- ⚠️ Para produção, considere adicionar validação adicional no Apps Script

## 📝 Limitações

- **Gratuito**: Até 20.000 execuções por dia
- **Sem limite de linhas** na planilha (até 10 milhões de células)
- **Velocidade**: Pode levar 1-2 segundos para aparecer na planilha

## 🎉 Pronto!

Agora seu formulário está salvando automaticamente todos os contatos no Google Sheets!

---

**Dica**: Mantenha a planilha aberta em uma aba para monitorar os contatos em tempo real! 📊

**Problemas?** Verifique o console do navegador (F12 > Console) para mensagens de erro.
