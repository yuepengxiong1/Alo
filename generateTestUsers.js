// Test User Generator for Alo App
// Creates multiple users with preset data for testing purposes

/**
 * Generates test users with realistic preset data
 * @param {number} count - Number of test users to generate (default: 10)
 * @param {boolean} clearExisting - Whether to clear existing test users first (default: false)
 */
function generateTestUsers(count = 10, clearExisting = false) {
    const testUserPrefix = "testuser";
    
    // Clear existing test users if requested
    if (clearExisting) {
        clearTestUsers();
    }
    
    // Sample data pools for variety
    const displayNames = [
        "Alex Green", "Jordan Smith", "Casey Brown", "Morgan Davis", "Riley Johnson",
        "Taylor Wilson", "Jamie Martinez", "Avery Anderson", "Quinn Thomas", "Drew Jackson",
        "Sam White", "Chris Harris", "Pat Martin", "Robin Lee", "Leslie Walker"
    ];
    
    const bios = [
        "Passionate about sustainability and reducing my carbon footprint!",
        "On a journey to make Earth greener, one task at a time.",
        "Climate action starts with small steps. Let's do this together!",
        "Eco-warrior in training. Every day is Earth Day!",
        "Trying to live more sustainably and inspire others.",
        "Believer in the power of community action for our planet.",
        "Making green choices for a better tomorrow.",
        "Reducing waste and loving it!",
        "Plant-based living and carbon-conscious choices.",
        "Small changes, big impact. Join me!"
    ];
    
    // Task data - matching the allTasks array from mainPointsHandler.js
    const taskPool = [
        { taskIdentifier: 'A', emissions: 3.0, points: 10 },
        { taskIdentifier: 'B', emissions: 0.5, points: 5 },
        { taskIdentifier: 'C', emissions: 0.9, points: 10 },
        { taskIdentifier: 'D', emissions: 0.7, points: 5 },
        { taskIdentifier: 'E', emissions: 1.1, points: 15 },
        { taskIdentifier: 'F', emissions: 0.3, points: 5 },
        { taskIdentifier: 'G', emissions: 3.0, points: 20 },
        { taskIdentifier: 'H', emissions: 2.4, points: 15 },
        { taskIdentifier: 'I', emissions: 1.2, points: 10 },
        { taskIdentifier: 'J', emissions: 0.8, points: 10 },
        { taskIdentifier: 'K', emissions: 0.1, points: 5 },
        { taskIdentifier: 'L', emissions: 0.2, points: 10 },
        { taskIdentifier: 'M', emissions: 0.05, points: 5 },
        { taskIdentifier: 'N', emissions: 0.4, points: 5 },
        { taskIdentifier: 'O', emissions: 0.2, points: 5 },
        { taskIdentifier: 'P', emissions: 0.6, points: 10 },
        { taskIdentifier: 'Q', emissions: 0.2, points: 5 },
        { taskIdentifier: 'R', emissions: 5.0, points: 25 },
        { taskIdentifier: 'S', emissions: 0.5, points: 10 },
        { taskIdentifier: 'T', emissions: 0.5, points: 15 },
        { taskIdentifier: 'U', emissions: 0.02, points: 5 }
    ];
    
    const createdUsers = [];
    
    for (let i = 1; i <= count; i++) {
        const username = `${testUserPrefix}${i}`;
        const displayName = displayNames[i % displayNames.length];
        const bio = bios[i % bios.length];
        
        // Generate random birthday (ages 18-65)
        const year = 2025 - (18 + Math.floor(Math.random() * 47));
        const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
        const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
        const birthday = `${year}-${month}-${day}`;
        
        // Random level (1-5)
        const level = 1 + Math.floor(Math.random() * 5);
        
        // Calculate points based on level
        let pointsNeeded = 50;
        for (let l = 1; l < level; l++) {
            pointsNeeded *= 2;
        }
        const currentPoints = Math.floor(Math.random() * pointsNeeded);
        
        // Calculate total points (sum of all previous levels + current)
        let totalPoints = currentPoints;
        let tempNeeded = 50;
        for (let l = 1; l < level; l++) {
            totalPoints += tempNeeded;
            tempNeeded *= 2;
        }
        
        // Generate random completed tasks (3-15 tasks)
        const numCompletedTasks = 3 + Math.floor(Math.random() * 13);
        const completedTaskIdentifiers = [];
        let totalEmissions = 0;
        let totalTaskPoints = 0;
        
        for (let t = 0; t < numCompletedTasks; t++) {
            const randomTask = taskPool[Math.floor(Math.random() * taskPool.length)];
            completedTaskIdentifiers.push(randomTask.taskIdentifier);
            totalEmissions += randomTask.emissions;
            totalTaskPoints += randomTask.points;
        }
        
        // Generate CO2 data for the week (7 days)
        const co2Week = [];
        for (let d = 0; d < 7; d++) {
            // Random daily CO2 savings between 0.5 and 8 kg
            const dailyCO2 = Math.random() * 7.5 + 0.5;
            co2Week.push(parseFloat(dailyCO2.toFixed(2)));
        }
        
        const co2Today = co2Week[0]; // First element is "today"
        const co2LastWeek = parseFloat((Math.random() * 10 + 2).toFixed(2)); // Random last week total
        
        // Create the user in localStorage
        localStorage.setItem(username, 'true');
        localStorage.setItem(`${username}:DisplayName`, displayName);
        localStorage.setItem(`${username}:BirthDay`, birthday);
        localStorage.setItem(`${username}:BIo`, bio);
        localStorage.setItem(`${username}:Level`, String(level));
        localStorage.setItem(`${username}:PlantScore`, String(currentPoints));
        localStorage.setItem(`${username}:TotalPoints`, String(totalPoints));
        localStorage.setItem(`${username}:PointsNeeded`, String(pointsNeeded));
        localStorage.setItem(`${username}:CompletedTasks`, completedTaskIdentifiers.join(','));
        localStorage.setItem(`${username}:CO2Today`, String(co2Today));
        localStorage.setItem(`${username}:CO2Week`, JSON.stringify(co2Week));
        localStorage.setItem(`${username}:CO2LastWeek`, String(co2LastWeek));
        localStorage.setItem(`${username}:LastOnline`, new Date().toISOString());
        
        createdUsers.push({
            username,
            displayName,
            level,
            currentPoints,
            totalPoints,
            completedTasks: numCompletedTasks,
            co2Today,
            co2WeekAvg: (co2Week.reduce((a, b) => a + b, 0) / 7).toFixed(2)
        });
    }
    
    console.log(`✅ Successfully generated ${count} test users!`);
    console.table(createdUsers);
    
    return createdUsers;
}

/**
 * Clears all test users from localStorage
 */
function clearTestUsers() {
    const testUserPrefix = "testuser";
    const keysToRemove = [];
    
    // Find all test user keys
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(testUserPrefix)) {
            keysToRemove.push(key);
        }
    }
    
    // Remove all test user data
    keysToRemove.forEach(key => {
        if (key.includes(':')) {
            // This is user data (e.g., "testuser1:DisplayName")
            localStorage.removeItem(key);
        } else {
            // This is the user marker (e.g., "testuser1")
            const username = key;
            const dataKeys = [
                `:DisplayName`, `:BirthDay`, `:BIo`, `:Level`, `:PlantScore`,
                `:TotalPoints`, `:PointsNeeded`, `:CompletedTasks`, `:CO2Today`,
                `:CO2Week`, `:CO2LastWeek`, `:LastOnline`, `:HighestChallenge`, `:HighestAccepted`
            ];
            
            dataKeys.forEach(suffix => {
                localStorage.removeItem(username + suffix);
            });
            
            localStorage.removeItem(username);
        }
    });
    
    console.log(`🗑️ Cleared ${keysToRemove.length} test user entries`);
}

/**
 * Lists all test users currently in localStorage
 */
function listTestUsers() {
    const testUserPrefix = "testuser";
    const users = [];
    
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(testUserPrefix) && !key.includes(':')) {
            const username = key;
            const displayName = localStorage.getItem(`${username}:DisplayName`) || 'N/A';
            const level = localStorage.getItem(`${username}:Level`) || '0';
            const co2Today = localStorage.getItem(`${username}:CO2Today`) || '0';
            
            users.push({
                username,
                displayName,
                level,
                co2Today: parseFloat(co2Today).toFixed(2) + ' kg'
            });
        }
    }
    
    if (users.length > 0) {
        console.log(`📋 Found ${users.length} test users:`);
        console.table(users);
    } else {
        console.log('No test users found.');
    }
    
    return users;
}

/**
 * Quick setup: Generate default set of test users
 */
function quickSetup() {
    console.log('🚀 Running quick setup...');
    clearTestUsers();
    generateTestUsers(15, false);
    console.log('✨ Setup complete! Refresh your community impact page to see the data.');
}

// Make functions available globally
if (typeof window !== 'undefined') {
    window.generateTestUsers = generateTestUsers;
    window.clearTestUsers = clearTestUsers;
    window.listTestUsers = listTestUsers;
    window.quickSetup = quickSetup;
}

// Auto-run message
console.log(`
╔════════════════════════════════════════════════════════════╗
║          Test User Generator Loaded Successfully           ║
╠════════════════════════════════════════════════════════════╣
║ Available Commands:                                        ║
║                                                            ║
║  quickSetup()                                              ║
║    → Generate 15 test users with default settings         ║
║                                                            ║
║  generateTestUsers(count, clearExisting)                   ║
║    → Generate 'count' test users                           ║
║    → Example: generateTestUsers(20, true)                  ║
║                                                            ║
║  listTestUsers()                                           ║
║    → Show all existing test users                          ║
║                                                            ║
║  clearTestUsers()                                          ║
║    → Remove all test users from localStorage               ║
╚════════════════════════════════════════════════════════════╝
`);
