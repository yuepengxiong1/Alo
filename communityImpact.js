// Community Impact Calculator for Landing Page
// Calculates and displays aggregate CO2 savings across all Alo users

// Check if user is already logged in and redirect
window.addEventListener('DOMContentLoaded', function() {
    const currentUser = localStorage.getItem('CurrentUser');
    if (currentUser) {
        window.location.href = './main.html';
    }
    
    // Calculate and display community impact
    calculateCommunityImpact();
});

/**
 * Scans all users in localStorage and aggregates their CO2 savings data
 */
function calculateCommunityImpact() {
    let totalCO2Today = 0;
    let totalCO2Week = 0;
    let totalCO2AllTime = 0;
    
    console.log('=== Community Impact Calculation ===');
    console.log('Getting all registered users...');
    
    // Get all registered users using UserAuth function
    const allUsers = getAllUsers();
    const totalUsers = allUsers.length;
    
    console.log(`Found ${totalUsers} users`);
    
    // Iterate through all users and aggregate their CO2 data
    allUsers.forEach(username => {
        console.log(`Processing user: ${username}`);
        
        // Get user's CO2 data
        const userCO2Today = parseFloat(localStorage.getItem(username + ':CO2Today')) || 0;
        const userCO2Week = localStorage.getItem(username + ':CO2Week');
        
        console.log(`  - CO2 Today: ${userCO2Today} kg`);
        totalCO2Today += userCO2Today;
        
        // Parse weekly CO2 data
        if (userCO2Week) {
            try {
                const weekArray = JSON.parse(userCO2Week);
                if (Array.isArray(weekArray)) {
                    const weekSum = weekArray.reduce((sum, val) => sum + (parseFloat(val) || 0), 0);
                    console.log(`  - CO2 Week: ${weekSum} kg (from array: ${weekArray})`);
                    totalCO2Week += weekSum;
                }
            } catch (e) {
                // If parsing fails, just use today's value
                console.log(`  - CO2 Week: Failed to parse, using today's value`);
                totalCO2Week += userCO2Today;
            }
        } else {
            console.log(`  - CO2 Week: No data found`);
        }
    });
    
    // Calculate all-time (estimate: week data * 4 for monthly impact)
    totalCO2AllTime = totalCO2Week > 0 ? totalCO2Week * 4 : totalCO2Today * 30;
    
    console.log('\n=== Summary ===');
    console.log(`Total Users: ${totalUsers}`);
    console.log(`Total CO2 Today: ${totalCO2Today.toFixed(2)} kg`);
    console.log(`Total CO2 Week: ${totalCO2Week.toFixed(2)} kg`);
    console.log(`Total CO2 All Time (estimated): ${totalCO2AllTime.toFixed(2)} kg`);
    console.log('==================\n');
    
    // Update the UI
    updateCommunityGraph(totalUsers, totalCO2Today, totalCO2Week, totalCO2AllTime);
}

/**
 * Updates the community impact graph UI with calculated values
 * @param {number} users - Total number of users
 * @param {number} today - Total CO2 saved today (kg)
 * @param {number} week - Total CO2 saved this week (kg)
 * @param {number} total - Total CO2 saved all time (kg)
 */
function updateCommunityGraph(users, today, week, total) {
    // Format numbers for display
    const formatCO2 = (val) => {
        if (val >= 1000) {
            return (val / 1000).toFixed(1) + 't'; // tons
        }
        return val.toFixed(1) + ' kg';
    };
    
    // Calculate average per user (what community members save on average)
    const avgToday = users > 0 ? today / users : 0;
    const avgWeek = users > 0 ? week / users : 0;
    const avgTotal = users > 0 ? total / users : 0;
    
    console.log('\n=== Per User Averages ===');
    console.log(`Avg Today: ${avgToday.toFixed(2)} kg`);
    console.log(`Avg Week: ${avgWeek.toFixed(2)} kg`);
    console.log(`Avg Total: ${avgTotal.toFixed(2)} kg`);
    
    // Update summary stats
    const totalUsersEl = document.getElementById('total-users');
    const totalSavedEl = document.getElementById('total-saved');
    const avgPerUserEl = document.getElementById('avg-per-user');
    
    if (totalUsersEl) totalUsersEl.textContent = users;
    if (totalSavedEl) totalSavedEl.textContent = formatCO2(total);
    if (avgPerUserEl) avgPerUserEl.textContent = formatCO2(avgTotal);
    
    // Update line graph
    updateLineGraph(avgToday, avgWeek, avgTotal);
    
    console.log('Graph updated successfully with community data');
}

/**
 * Updates the SVG line graph with community averages per day
 * @param {number} avgToday - Average CO2 saved per user today
 * @param {number} avgWeek - Average CO2 saved per user this week
 * @param {number} avgTotal - Average CO2 saved per user all time
 */
function updateLineGraph(avgToday, avgWeek, avgTotal) {
    const formatCO2 = (val) => {
        if (val >= 1000) {
            return (val / 1000).toFixed(1);
        }
        return val.toFixed(1);
    };
    
    // Graph dimensions (matching SVG viewBox)
    const graphHeight = 320; // 370 - 50 (axis area)
    const maxValue = 40; // Maximum kg CO2 on Y-axis (USA average: ~38 kg/day)
    const xPositions = [110, 210, 310, 410, 510, 610, 710];
    
    // Calculate Y positions (inverted because SVG Y increases downward)
    const calculateY = (value) => {
        const clampedValue = Math.min(value, maxValue);
        return 370 - (clampedValue / maxValue * graphHeight);
    };
    
    // Get daily values from week data (from all users)
    const dailyValues = [];
    
    // Get all users and calculate average per day from weekly CO2 data
    const allUsers = getAllUsers();
    
    allUsers.forEach(username => {
        const userCO2Week = localStorage.getItem(username + ':CO2Week');
        if (userCO2Week) {
            try {
                const weekArray = JSON.parse(userCO2Week);
                if (Array.isArray(weekArray)) {
                    for (let day = 0; day < 7; day++) {
                        if (!dailyValues[day]) dailyValues[day] = 0;
                        dailyValues[day] += parseFloat(weekArray[day]) || 0;
                    }
                }
            } catch (e) {}
        }
    });
    
    // Calculate average per user for each day
    const userCount = parseInt(document.getElementById('total-users')?.textContent || '1');
    const avgDailyValues = dailyValues.map(val => userCount > 0 ? val / userCount : 0);
    
    // Fill in missing days with 0
    while (avgDailyValues.length < 7) {
        avgDailyValues.push(0);
    }
    
    console.log('\n=== Line Graph Daily Values ===');
    avgDailyValues.forEach((val, i) => {
        console.log(`Day ${i + 1}: ${val.toFixed(2)} kg`);
    });
    
    // Build polyline points for community line
    const points = xPositions.map((x, i) => `${x},${calculateY(avgDailyValues[i])}`).join(' ');
    
    // Update community line path
    const communityLine = document.getElementById('community-line');
    if (communityLine) {
        communityLine.setAttribute('points', points);
    }
    
    // Update community dots and labels
    for (let i = 0; i < 7; i++) {
        const dot = document.getElementById(`community-dot-${i + 1}`);
        const label = document.getElementById(`community-label-${i + 1}`);
        const yPos = calculateY(avgDailyValues[i]);
        
        if (dot) dot.setAttribute('cy', yPos);
        if (label) {
            label.textContent = formatCO2(avgDailyValues[i]);
            label.setAttribute('y', yPos - 10);
        }
    }
}
