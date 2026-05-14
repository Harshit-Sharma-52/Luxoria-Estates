const { readSheet, appendRow, getSheet } = require('./google-sheets');

const SHEET_RANGE = 'Properties!A:Q';

function parseProperties(properties) {
  if (!properties || properties.length < 2) return [];
  const headers = properties[0];
  const rows = properties.slice(1);
  return rows.map(row => {
    const obj = {};
    headers.forEach((h, i) => { obj[h.trim().toLowerCase()] = row[i] || ''; });
    return {
      id: parseInt(obj.id) || 0,
      title: obj.title || '',
      location: obj.location || '',
      price: parseFloat(obj.price) || 0,
      priceLabel: obj.pricelabel || '',
      beds: parseInt(obj.beds) || 0,
      baths: parseInt(obj.baths) || 0,
      sqft: parseInt(obj.sqft) || 0,
      type: obj.type || 'sale',
      category: obj.category || 'luxury',
      tag: obj.tag || '',
      description: obj.description || '',
      features: obj.features ? obj.features.split(',').map(f => f.trim()) : [],
      year: parseInt(obj.year) || 2026,
      agent: parseInt(obj.agent) || 1,
      color: obj.color || 'linear-gradient(135deg, #1a1a2e, #16213e)',
      image: obj.image || null
    };
  });
}

function buildRow(body, existing) {
  return [
    body.id ?? existing?.[0] ?? '',
    body.title ?? existing?.[1] ?? '',
    body.location ?? existing?.[2] ?? '',
    String(body.price ?? existing?.[3] ?? '0'),
    body.priceLabel ?? existing?.[4] ?? '',
    String(body.beds ?? existing?.[5] ?? '0'),
    String(body.baths ?? existing?.[6] ?? '0'),
    String(body.sqft ?? existing?.[7] ?? '0'),
    body.type ?? existing?.[8] ?? 'sale',
    body.category ?? existing?.[9] ?? 'luxury',
    body.tag ?? existing?.[10] ?? '',
    body.description ?? existing?.[11] ?? '',
    body.features ?? existing?.[12] ?? '',
    String(body.year ?? existing?.[13] ?? '2026'),
    String(body.agent ?? existing?.[14] ?? '1'),
    body.color ?? existing?.[15] ?? 'linear-gradient(135deg, #1a1a2e, #16213e)',
    body.image ?? existing?.[16] ?? ''
  ];
}

exports.handler = async (event) => {
  const method = event.httpMethod;

  try {
    if (method === 'GET') {
      const properties = await readSheet(SHEET_RANGE);
      const parsed = parseProperties(properties);
      return {
        statusCode: 200,
        body: JSON.stringify({ properties: parsed })
      };
    }

    if (method === 'POST') {
      const body = JSON.parse(event.body);
      const { action } = body;

      if (action === 'add') {
        const properties = await readSheet(SHEET_RANGE);
        const nextId = properties.length;
        const row = buildRow({ ...body, id: nextId });
        await appendRow(SHEET_RANGE, row);
        return {
          statusCode: 200,
          body: JSON.stringify({ success: true, message: 'Property added to Google Sheets', id: nextId })
        };
      }

      if (action === 'edit') {
        const properties = await readSheet(SHEET_RANGE);
        const targetId = String(body.id);
        let rowIdx = -1;
        for (let i = 1; i < properties.length; i++) {
          if (String(properties[i][0]) === targetId) { rowIdx = i; break; }
        }
        if (rowIdx < 1) {
          return { statusCode: 400, body: JSON.stringify({ error: 'Property not found in sheet' }) };
        }
        const existing = properties[rowIdx];
        const { sheets, sheetId } = await getSheet();
        const row = buildRow(body, existing);
        await sheets.spreadsheets.values.update({
          spreadsheetId: sheetId,
          range: `Properties!A${rowIdx + 1}:Q${rowIdx + 1}`,
          valueInputOption: 'USER_ENTERED',
          requestBody: { values: [row] }
        });
        return {
          statusCode: 200,
          body: JSON.stringify({ success: true, message: 'Property updated in Google Sheets' })
        };
      }

      if (action === 'delete') {
        const properties = await readSheet(SHEET_RANGE);
        const targetId = String(body.id);
        let rowIdx = -1;
        for (let i = 1; i < properties.length; i++) {
          if (String(properties[i][0]) === targetId) { rowIdx = i; break; }
        }
        if (rowIdx < 1) {
          return { statusCode: 400, body: JSON.stringify({ error: 'Property not found in sheet' }) };
        }
        const { sheets, sheetId } = await getSheet();
        await sheets.spreadsheets.batchUpdate({
          spreadsheetId: sheetId,
          requestBody: {
            requests: [{
              deleteDimension: {
                range: {
                  sheetId: 0,
                  dimension: 'ROWS',
                  startIndex: rowIdx,
                  endIndex: rowIdx + 1
                }
              }
            }]
          }
        });
        return {
          statusCode: 200,
          body: JSON.stringify({ success: true, message: 'Property deleted from Google Sheets' })
        };
      }

      return { statusCode: 400, body: JSON.stringify({ error: 'Unknown action' }) };
    }

    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  } catch (err) {
    console.error('Properties error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to process properties', properties: [] })
    };
  }
};
