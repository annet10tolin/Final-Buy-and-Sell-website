// Create a fresh test user and verify all auth flows work
const API_URL = 'http://localhost:3000';

// Generate unique user credentials
const timestamp = Date.now();
const testUser = {
    username: `testuser_${timestamp}`,
    email: `testuser_${timestamp}@kju.edu`,
    password: 'Test@Secure123',
    name: 'Test Student',
    phone: '9876543210'
};

async function test() {
    console.log('🧪 Fresh User Authentication Test');
    console.log('===================================\n');
    console.log('Test User:', JSON.stringify(testUser, null, 2));
    
    // Step 1: Signup
    console.log('\n1️⃣  SIGNUP TEST');
    console.log('-'.repeat(40));
    let signupResponse;
    try {
        const response = await fetch(`${API_URL}/api/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testUser)
        });
        signupResponse = await response.json();
        console.log('✅ Signup Status:', response.status);
        console.log('   Token:', signupResponse.token?.substring(0, 20) + '...');
        console.log('   User ID:', signupResponse.user?.id);
        console.log('   Name:', signupResponse.user?.name);
    } catch (error) {
        console.error('❌ Signup Failed:', error.message);
        process.exit(1);
    }
    
    // Step 2: Login with Username
    console.log('\n2️⃣  LOGIN WITH USERNAME TEST');
    console.log('-'.repeat(40));
    try {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: testUser.username,
                password: testUser.password
            })
        });
        const loginResponse = await response.json();
        console.log('✅ Login Status:', response.status);
        if (response.status === 200) {
            console.log('   Token:', loginResponse.token?.substring(0, 20) + '...');
            console.log('   User:', loginResponse.user?.username);
        } else {
            console.log('❌ Error:', loginResponse.message);
        }
    } catch (error) {
        console.error('❌ Login Failed:', error.message);
    }
    
    // Step 3: Login with Email
    console.log('\n3️⃣  LOGIN WITH EMAIL TEST');
    console.log('-'.repeat(40));
    try {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: testUser.email,
                password: testUser.password
            })
        });
        const loginResponse = await response.json();
        console.log('✅ Login Status:', response.status);
        if (response.status === 200) {
            console.log('   Token:', loginResponse.token?.substring(0, 20) + '...');
            console.log('   User:', loginResponse.user?.email);
        } else {
            console.log('❌ Error:', loginResponse.message);
        }
    } catch (error) {
        console.error('❌ Login Failed:', error.message);
    }
    
    // Step 4: Login with Wrong Password
    console.log('\n4️⃣  LOGIN WITH WRONG PASSWORD TEST (Should Fail)');
    console.log('-'.repeat(40));
    try {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: testUser.username,
                password: 'WrongPassword123'
            })
        });
        const loginResponse = await response.json();
        console.log('✅ Status:', response.status, '(Expected: 401)');
        console.log('   Error:', loginResponse.message);
    } catch (error) {
        console.error('❌ Request Failed:', error.message);
    }
    
    console.log('\n✅ All tests completed!\n');
    process.exit(0);
}

setTimeout(test, 500);
