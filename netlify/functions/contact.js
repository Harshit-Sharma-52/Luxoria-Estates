const { appendRow } = require('./google-sheets');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const { name, email, phone, interest, message, timestamp } = JSON.parse(event.body);

    if (!name || !email || !message) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Name, email, and message are required' }) };
    }

    const now = timestamp || new Date().toISOString();

    await appendRow('Contact!A:G', [
      now,
      name,
      email,
      phone || '',
      interest || '',
      message,
      'New'
    ]);

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: 'Thank you! Our team will contact you within 24 hours.' })
    };
  } catch (err) {
    console.error('Contact error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to submit. Please email us directly at hello@luxoriaestates.com' })
    };
  }
};
