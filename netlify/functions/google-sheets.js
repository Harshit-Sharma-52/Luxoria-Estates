const { google } = require('googleapis');

function getAuthClient() {
  const key = (process.env.GOOGLE_PRIVATE_KEY || '')
    .replace(/\\n/g, '\n')
    .replace(/"([^"]*)"/, '$1');

  return new google.auth.JWT(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    null,
    key,
    ['https://www.googleapis.com/auth/spreadsheets']
  );
}

async function getSheet() {
  const auth = getAuthClient();
  const sheets = google.sheets({ version: 'v4', auth });
  const sheetId = process.env.GOOGLE_SHEET_ID;
  return { sheets, sheetId };
}

async function appendRow(sheetName, values) {
  const { sheets, sheetId } = await getSheet();
  const res = await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: sheetName,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [values] },
  });
  return res;
}

async function readSheet(sheetName) {
  const { sheets, sheetId } = await getSheet();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: sheetName,
  });
  return res.data.values || [];
}

async function findRow(sheetName, columnIndex, value) {
  const rows = await readSheet(sheetName);
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][columnIndex] === value) return { row: rows[i], index: i };
  }
  return null;
}

module.exports = { appendRow, readSheet, findRow, getSheet };
