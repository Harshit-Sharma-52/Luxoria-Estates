const { appendRow, findRow } = require('./google-sheets');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const { email } = JSON.parse(event.body);

    if (!email) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Email is required' }) };
    }

    const existing = await findRow('Newsletter!A:B', 0, email);
    if (existing) {
      return {
        statusCode: 200,
        body: JSON.stringify({ success: true, message: 'You are already subscribed!' })
      };
    }

    await appendRow('Newsletter!A:B', [
      email,
      new Date().toISOString()
    ]);

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: 'Welcome to Luxoria Estates! Check your inbox for exclusive property insights.' })
    };
  } catch (err) {
    console.error('Newsletter error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Subscription failed. Please try again.' })
    };
  }
};
