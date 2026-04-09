// Test username case sensitivity
const API_URL = 'http://localhost:3000';

const username = 'testuser_1775724415897';
const password = 'Test@Secure123';

async function testLogin() {
    console.log('Testing login with username:', username);
    
    const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });
    
    const data = await response.json();
    console.log('Status:', response.status);
    console.log('Response:', JSON.stringify(data, null, 2));
    process.exit(0);
}

setTimeout(testLogin, 500);
