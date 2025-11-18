// Test Script for Community Impact Data Collection
// Run this in the browser console on index.html to verify data collection

console.log('====================================');
console.log('COMMUNITY IMPACT DATA COLLECTION TEST');
console.log('====================================\n');

// Test 1: Check if communityImpact.js is loaded
console.log('Test 1: Script Loading');
if (typeof calculateCommunityImpact === 'function') {
    console.log('✓ communityImpact.js loaded successfully');
} else {
    console.log('✗ communityImpact.js NOT loaded');
}

// Test 2: Check localStorage for user data
console.log('\nTest 2: User Data in localStorage');
let userCount = 0;
let usersWithCO2Data = [];
let usersWithoutCO2Data = [];

for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    
    // Check if this is a user key
    if (key && localStorage.getItem(key) === 'true') {
        // Skip system keys
        if (key === 'CurrentUser' || key === 'theme' || key === 'highContrast' || 
            key === 'fontSize' || key === 'fontFamily' || key === 'fontColor') {
            continue;
        }
        
        userCount++;
        const co2Today = localStorage.getItem(key + ':CO2Today');
        const co2Week = localStorage.getItem(key + ':CO2Week');
        
        if (co2Today || co2Week) {
            usersWithCO2Data.push({
                username: key,
                co2Today: co2Today || '0',
                co2Week: co2Week || 'null'
            });
        } else {
            usersWithoutCO2Data.push(key);
        }
    }
}

console.log(`Total users found: ${userCount}`);
console.log(`Users with CO2 data: ${usersWithCO2Data.length}`);
console.log(`Users without CO2 data: ${usersWithoutCO2Data.length}`);

if (usersWithCO2Data.length > 0) {
    console.log('\nUsers with CO2 data:');
    usersWithCO2Data.forEach(user => {
        console.log(`  - ${user.username}:`);
        console.log(`    Today: ${user.co2Today} kg`);
        console.log(`    Week: ${user.co2Week}`);
    });
}

if (usersWithoutCO2Data.length > 0) {
    console.log('\nUsers without CO2 data:');
    usersWithoutCO2Data.forEach(username => {
        console.log(`  - ${username}`);
    });
}

// Test 3: Check DOM elements
console.log('\nTest 3: DOM Elements');
const elements = {
    'total-users': document.getElementById('total-users'),
    'total-saved': document.getElementById('total-saved'),
    'avg-per-user': document.getElementById('avg-per-user'),
    'community-today': document.getElementById('community-today'),
    'community-week': document.getElementById('community-week'),
    'community-total': document.getElementById('community-total')
};

let allElementsFound = true;
for (const [id, element] of Object.entries(elements)) {
    if (element) {
        console.log(`✓ Element #${id} found`);
    } else {
        console.log(`✗ Element #${id} NOT found`);
        allElementsFound = false;
    }
}

// Test 4: Verify data calculation
console.log('\nTest 4: Data Calculation');
if (userCount === 0) {
    console.log('⚠ No users found. Create a test user with CO2 data to verify:');
    console.log('  localStorage.setItem("testuser", "true");');
    console.log('  localStorage.setItem("testuser:CO2Today", "5.5");');
    console.log('  localStorage.setItem("testuser:CO2Week", "[5.5, 3.2, 4.1, 2.8, 6.0, 3.5, 4.9]");');
} else if (usersWithCO2Data.length === 0) {
    console.log('⚠ Users exist but have no CO2 data');
    console.log('  Users need to complete tasks or book flights to generate CO2 savings');
} else {
    console.log('✓ Users with CO2 data found - calculation should work');
}

// Test 5: Run calculation manually
console.log('\nTest 5: Manual Calculation Test');
if (typeof calculateCommunityImpact === 'function') {
    console.log('Running calculateCommunityImpact()...');
    calculateCommunityImpact();
    console.log('✓ Function executed (check console for detailed output)');
} else {
    console.log('✗ Cannot run - function not available');
}

console.log('\n====================================');
console.log('TEST COMPLETE');
console.log('====================================');
