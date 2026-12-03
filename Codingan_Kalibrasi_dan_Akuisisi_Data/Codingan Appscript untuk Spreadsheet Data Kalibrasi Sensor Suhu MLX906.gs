const SPREADSHEET_ID = '1hyJKFkmaHasnxijWitMmTGWKFYn4pfmLenA-KI20zRE';
const SHEET_NAME = 'Sheet1';

function doGet(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    return ContentService.createTextOutput("Error: Sheet tidak ditemukan!").setMimeType(ContentService.MimeType.TEXT);
  }

  try {
    const date = e.parameter.date || "N/A";
    const time = e.parameter.time || "N/A";
    const temp = e.parameter.temp || ""; 
    const unit = e.parameter.unit || "C";
    
    const serverTime = new Date();

    if (sheet.getLastRow() === 0) {
      const headers = ['Timestamp Server', 'Date Asal', 'Time Asal', 'Suhu', 'Unit'];
      sheet.appendRow(headers);
    }

    if (temp !== "") {
      let formattedTimestamp = Utilities.formatDate(serverTime, "GMT+7", "dd/MM/yyyy HH:mm:ss");
      
      sheet.appendRow([formattedTimestamp, date, time, temp, unit]);
    }

    return ContentService.createTextOutput("Success: 1 Data Suhu Tersimpan").setMimeType(ContentService.MimeType.TEXT);

  } catch (error) {
    return ContentService.createTextOutput("Error: " + error.message).setMimeType(ContentService.MimeType.TEXT);
  }
}
