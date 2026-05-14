const { appendRow } = require('./google-sheets');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const { propertyId, propertyTitle, name, email, message } = JSON.parse(event.body);

    if (!name || !email || !propertyId) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Name, email, and property are required' }) };
    }

    await appendRow('Inquiries!A:F', [
      new Date().toISOString(),
      propertyId,
      propertyTitle || '',
      name,
      email,
      message || ''
    ]);

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: 'Thank you! Our luxury advisors will respond shortly.' })
    };
  } catch (err) {
    console.error('Inquiry error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to send inquiry.' })
    };
  }
};
