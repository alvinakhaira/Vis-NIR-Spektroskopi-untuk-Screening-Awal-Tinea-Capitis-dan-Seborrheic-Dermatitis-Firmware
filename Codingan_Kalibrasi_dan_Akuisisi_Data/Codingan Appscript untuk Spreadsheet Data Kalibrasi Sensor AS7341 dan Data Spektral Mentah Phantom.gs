const SPREADSHEET_ID = '1aBS9WbQKeoRNGiEqNoQztn6haOmfxBCIVPbRrIbqIvg';
const SHEET_NAME = 'Sheet1';

function doGet(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    return ContentService.createTextOutput("Error: Sheet tidak ditemukan!").setMimeType(ContentService.MimeType.TEXT);
  }

  try {
    if (sheet.getLastRow() === 0) {
      const headers = [
        'Timestamp', 'Date', 'Time', 
        'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 
        'CLR', 'NIR'
      ];
      sheet.appendRow(headers);
    }

    const rawDate = e.parameter.date || "N/A";
    const rawTime = e.parameter.time || "N/A";
    
    const rawF1 = e.parameter.f1 || "0";
    const rawF2 = e.parameter.f2 || "0";
    const rawF3 = e.parameter.f3 || "0";
    const rawF4 = e.parameter.f4 || "0";
    const rawF5 = e.parameter.f5 || "0";
    const rawF6 = e.parameter.f6 || "0";
    const rawF7 = e.parameter.f7 || "0";
    const rawF8 = e.parameter.f8 || "0";
    const rawClr = e.parameter.clr || "0";
    const rawNir = e.parameter.nir || "0";

    const dateArr = rawDate.split(',');
    const timeArr = rawTime.split(',');
    const f1Arr = rawF1.split(',');
    const f2Arr = rawF2.split(',');
    const f3Arr = rawF3.split(',');
    const f4Arr = rawF4.split(',');
    const f5Arr = rawF5.split(',');
    const f6Arr = rawF6.split(',');
    const f7Arr = rawF7.split(',');
    const f8Arr = rawF8.split(',');
    const clrArr = rawClr.split(',');
    const nirArr = rawNir.split(',');

    const numRows = f1Arr.length;
    const timestamp = new Date();
    
    const dataToInsert = [];

    for (let i = 0; i < numRows; i++) {
      let d = dateArr[i] !== undefined ? dateArr[i] : dateArr[0];
      let t = timeArr[i] !== undefined ? timeArr[i] : timeArr[0];

      dataToInsert.push([
        timestamp, 
        d, 
        t,
        f1Arr[i], f2Arr[i], f3Arr[i], f4Arr[i], f5Arr[i], f6Arr[i], f7Arr[i], f8Arr[i], clrArr[i], nirArr[i]
      ]);
    }

    if (dataToInsert.length > 0) {
      const startRow = sheet.getLastRow() + 1;
      const startCol = 1;
      const numCols = dataToInsert[0].length;
      
      sheet.getRange(startRow, startCol, dataToInsert.length, numCols).setValues(dataToInsert);
    }

    return ContentService.createTextOutput("Success: " + numRows + " baris berhasil ditambahkan").setMimeType(ContentService.MimeType.TEXT);

  } catch (error) {
    return ContentService.createTextOutput("Error: " + error.message).setMimeType(ContentService.MimeType.TEXT);
  }
}
