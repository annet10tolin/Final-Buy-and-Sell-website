// Test script for authentication endpoints
const API_URL = 'http://localhost:3000';

async function testSignup() {
    console.log('\n=== TEST 1: SIGNUP ===');
    try {
        const response = await fetch(`${API_URL}/api/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'johndoe2024',
                email: 'johndoe@kju.edu',
                password: 'SecurePass123',
                name: 'John Doe',
                phone: '9988776655'
            })
        });
        const data = await response.json();
        console.log('Status:', response.status);
        console.log('Response:', JSON.stringify(data, null, 2));
        return data;
    } catch (error) {
        console.error('Signup Error:', error.message);
    }
}

async function testLogin() {
    console.log('\n=== TEST 2: LOGIN ===');
    try {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'johndoe2024',
                password: 'SecurePass123'
            })
        });
        const data = await response.json();
        console.log('Status:', response.status);
        console.log('Response:', JSON.stringify(data, null, 2));
        return data;
    } catch (error) {
        console.error('Login Error:', error.message);
    }
}

async function testLoginWithEmail() {
    console.log('\n=== TEST 3: LOGIN WITH EMAIL ===');
    try {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'johndoe@kju.edu',
                password: 'SecurePass123'
            })
        });
        const data = await response.json();
        console.log('Status:', response.status);
        console.log('Response:', JSON.stringify(data, null, 2));
        return data;
    } catch (error) {
        console.error('Login Error:', error.message);
    }
}

async function testDuplicateSignup() {
    console.log('\n=== TEST 4: DUPLICATE SIGNUP (Should fail) ===');
    try {
        const response = await fetch(`${API_URL}/api/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'johndoe2024',
                email: 'johndoe@kju.edu',
                password: 'AnotherPass123',
                name: 'Jane Doe',
                phone: '9988776655'
            })
        });
        const data = await response.json();
        console.log('Status:', response.status);
        console.log('Response:', JSON.stringify(data, null, 2));
        return data;
    } catch (error) {
        console.error('Duplicate Signup Error:', error.message);
    }
}

async function testInvalidLogin() {
    console.log('\n=== TEST 5: INVALID LOGIN (Should fail) ===');
    try {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'johndoe2024',
                password: 'WrongPassword'
            })
        });
        const data = await response.json();
        console.log('Status:', response.status);
        console.log('Response:', JSON.stringify(data, null, 2));
        return data;
    } catch (error) {
        console.error('Login Error:', error.message);
    }
}

// Run all tests
async function runAllTests() {
    console.log('✓ Starting Authentication Tests...');
    console.log('API URL:', API_URL);
    
    await testSignup();
    await testLogin();
    await testLoginWithEmail();
    await testDuplicateSignup();
    await testInvalidLogin();
    
    console.log('\n✓ All tests completed!');
    process.exit(0);
}

// Wait for server to be ready
setTimeout(runAllTests, 1000);
