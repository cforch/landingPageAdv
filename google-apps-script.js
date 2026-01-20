// ==========================================
// GOOGLE APPS SCRIPT - FORMULÁRIO DE CONTATO
// ==========================================
//
// INSTRUÇÕES:
// 1. Abra sua planilha no Google Sheets
// 2. Vá em: Extensões > Apps Script
// 3. Apague todo o código existente
// 4. Cole este código
// 5. Salve (Ctrl+S ou Cmd+S)
// 6. Clique em "Implantar" > "Nova implantação"
// 7. Selecione "Aplicativo da Web"
// 8. Configure: Executar como "Eu" e Acesso "Qualquer pessoa"
// 9. Copie a URL gerada
// 10. Cole a URL no arquivo script.js (linha 6)
//
// Para instruções detalhadas, veja: GOOGLE_SHEETS_SETUP.md
// ==========================================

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

    // OPCIONAL: Enviar email de notificação
    // Descomente as linhas abaixo e substitua "seu-email@gmail.com"
    /*
    MailApp.sendEmail({
      to: "seu-email@gmail.com",
      subject: "🔔 Novo contato da Landing Page",
      body: `
        Novo contato recebido!

        Nome: ${data.name}
        Email: ${data.email}
        Telefone: ${data.phone}
        Serviço: ${data.service}
        Mensagem: ${data.message}
        Data: ${data.timestamp}

        ---
        Esta é uma notificação automática do formulário de contato.
      `
    });
    */

    // Retorna sucesso
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'message': 'Dados salvos com sucesso!'
    }))
    .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Log do erro para debug
    Logger.log('Erro: ' + error.toString());

    // Retorna erro caso algo dê errado
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'error',
      'message': error.toString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
  }
}

// Função de teste (GET request) - opcional
function doGet(e) {
  return ContentService.createTextOutput("✅ Google Apps Script está funcionando corretamente!");
}

// FUNÇÃO OPCIONAL: Formatar automaticamente a planilha
// Execute esta função uma vez depois de implantar
// Clique em "Executar" > "formatarPlanilha"
function formatarPlanilha() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  // Definir cabeçalhos se não existirem
  var headers = sheet.getRange(1, 1, 1, 6).getValues()[0];
  if (headers[0] === '') {
    sheet.getRange(1, 1, 1, 6).setValues([
      ['Nome', 'Email', 'Telefone', 'Serviço', 'Mensagem', 'Data/Hora']
    ]);
  }

  // Formatar cabeçalhos (negrito e cor de fundo)
  var headerRange = sheet.getRange(1, 1, 1, 6);
  headerRange.setFontWeight("bold");
  headerRange.setBackground("#1a365d");
  headerRange.setFontColor("#ffffff");
  headerRange.setHorizontalAlignment("center");

  // Auto-ajustar largura das colunas
  sheet.autoResizeColumns(1, 6);

  // Congelar a primeira linha (cabeçalhos)
  sheet.setFrozenRows(1);

  Logger.log("✅ Planilha formatada com sucesso!");
}

// FUNÇÃO OPCIONAL: Limpar dados de teste
// Use com cuidado! Isso apaga todas as linhas exceto o cabeçalho
function limparDadosTeste() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();

  if (lastRow > 1) {
    sheet.deleteRows(2, lastRow - 1);
    Logger.log(`✅ ${lastRow - 1} linhas removidas. Apenas cabeçalhos mantidos.`);
  } else {
    Logger.log("ℹ️ Nenhum dado para limpar.");
  }
}
