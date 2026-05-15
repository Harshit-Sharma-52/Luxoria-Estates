exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const { username, password } = JSON.parse(event.body);

    const validUser = (process.env.ADMIN_USERNAME || 'luxoria.india').trim();
    const validPass = (process.env.ADMIN_PASSWORD || 'luxoria@123').trim();

    console.log(`Auth: comparing "${username}" vs "${validUser}", password length: ${password?.length} vs ${validPass?.length}`);

    if (username === validUser && password === validPass) {
      return {
        statusCode: 200,
        body: JSON.stringify({
          success: true,
          user: {
            username,
            role: 'admin',
            name: 'Luxoria Admin'
          },
          token: Buffer.from(`${username}:${Date.now()}`).toString('base64')
        })
      };
    }

    return {
      statusCode: 401,
      body: JSON.stringify({ error: 'Invalid credentials' })
    };
  } catch (err) {
    console.error('Auth error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Authentication failed' })
    };
  }
};
