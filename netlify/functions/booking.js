const { appendRow } = require('./google-sheets');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const { name, email, phone, type, date, time, notes, timestamp } = JSON.parse(event.body);

    if (!name || !email || !date || !time) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Name, email, date, and time are required' }) };
    }

    const now = timestamp || new Date().toISOString();

    await appendRow('Bookings!A:H', [
      now,
      name,
      email,
      phone || '',
      type || 'Property Purchase',
      date,
      time,
      notes || ''
    ]);

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: `Consultation booked for ${date} at ${time}. We'll confirm shortly.` })
    };
  } catch (err) {
    console.error('Booking error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Booking failed. Please call us at +377 97 700 000.' })
    };
  }
};
