function doGet() {
  return HtmlService
    .createHtmlOutputFromFile('Index')
    .setTitle('KPIs TYC Comercial');
}

// Obtener información de Google Sheets
function obtenerDatosBD() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = ss.getSheetByName('BD');

  if (!hoja) {
    throw new Error('No se encontró la pestaña BD');
  }

  const datos = hoja.getDataRange().getDisplayValues();

  return {
    encabezados: datos[0],
    registros: datos.slice(1).filter(fila =>
      fila.some(valor => valor !== '')
    )
  };
}
