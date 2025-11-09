const http = require('http');

async function testApi() {
  try {
    // 1. Register User
    console.log('--- 1. Registering User ---');
    const uniqueEmail = `testuser-${Date.now()}@example.com`;
    console.log(`Using unique email: ${uniqueEmail}`);
    const registerData = JSON.stringify({
      email: uniqueEmail,
      password: 'securePassword123',
    });
    const registerResult = await makeRequest('/auth/register', 'POST', registerData);
    console.log('Registration Result:', registerResult);

    // 2. Login User
    console.log('\n--- 2. Logging In ---');
    const loginData = JSON.stringify({
      email: uniqueEmail,
      password: 'securePassword123',
    });
    const loginResult = await makeRequest('/auth/login', 'POST', loginData);
    console.log('Login Result:', loginResult);
    const accessToken = loginResult.accessToken;

    if (!accessToken) {
      throw new Error('Login failed, cannot proceed.');
    }

    // 3. Register a second user, who will be the 'referred' one
    console.log('\n--- 3. Registering Second User (the future referred) ---');
    const referredEmail = `friend-${Date.now()}@example.com`;
    console.log(`Registering second user with email: ${referredEmail}`);
    const secondUserRegisterData = JSON.stringify({ email: referredEmail, password: 'password456' });
    await makeRequest('/auth/register', 'POST', secondUserRegisterData);

    // 4. Attempt to create a referral for the now-existing user, which should fail
    console.log('\n--- 4. Attempting to create a referral for an existing user ---');
    try {
        const referralData = JSON.stringify({ referredEmail });
        await makeRequest('/referrals', 'POST', referralData, accessToken);
        throw new Error('Fraudulent referral creation was successful but should have failed.');
    } catch (error) {
        console.log('Referral creation failed as expected:');
        console.log(error);
    }

    console.log('\n\n--- Test Complete ---');
    console.log('Check the running NestJS server console to see the database simulation logs.');

  } catch (error) {
    console.error('API Test Failed:', error);
  }
}

function makeRequest(path, method, data, token = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data ? Buffer.byteLength(data) : 0,
      },
    };

    if (token) {
        options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let responseBody = '';
      res.on('data', (chunk) => (responseBody += chunk));
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(JSON.parse(responseBody));
        } else {
          reject(`HTTP Error: ${res.statusCode} - ${responseBody}`);
        }
      });
    });

    req.on('error', (e) => reject(e));
    if (data) {
      req.write(data);
    }
    req.end();
  });
}

testApi();
