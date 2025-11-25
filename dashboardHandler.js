document.addEventListener('DOMContentLoaded', function() {
    // ============================================================================
    // DASHBOARD DATA LOADING
    // ============================================================================
    
    function loadDashboardStats() {
        // Load level and stage
        const level = parseInt(loadData('LV') || '1');
        const stages = ['Seedling', 'Sprout', 'Sapling', 'Young Tree', 'Adult Tree'];
        const stage = stages[Math.min(level - 1, stages.length - 1)];
        
        document.getElementById('dash-level').textContent = level;
        document.getElementById('dash-stage').textContent = stage;
        
        // Load total points
        const totalPoints = parseInt(loadData('TP') || '0');
        document.getElementById('dash-total-points').textContent = totalPoints.toLocaleString();
        
        // Load CO2 data
        const co2Today = parseFloat(loadData('C2T') || '0');
        document.getElementById('dash-co2-today').textContent = co2Today.toFixed(1) + ' kg';
        
        // Calculate week total
        let weekTotal = 0;
        try {
            const weekData = loadData('C2W');
            if (weekData) {
                const weekArray = JSON.parse(weekData);
                if (Array.isArray(weekArray)) {
                    weekTotal = weekArray.reduce((sum, val) => sum + (parseFloat(val) || 0), 0);
                }
            }
        } catch (e) {
            console.error('Error parsing week data:', e);
        }
        document.getElementById('dash-co2-week').textContent = weekTotal.toFixed(1) + ' kg';
        
        // Load completed tasks count
        const completedTasks = loadData('CT') || '';
        const taskCount = completedTasks ? completedTasks.split(',').filter(t => t.trim()).length : 0;
        document.getElementById('dash-tasks-completed').textContent = taskCount;
    }
    
    // ============================================================================
    // CALENDAR FUNCTIONALITY
    // ============================================================================
    
    let currentMonth = new Date().getMonth();
    let currentYear = new Date().getFullYear();
    
    function renderCalendar() {
        const calendarGrid = document.getElementById('calendar-grid');
        const monthYear = document.getElementById('calendar-month-year');
        
        // Clear existing calendar
        calendarGrid.innerHTML = '';
        
        // Set month/year header
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        monthYear.textContent = `${monthNames[currentMonth]} ${currentYear}`;
        
        // Add day headers
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            const header = document.createElement('div');
            header.className = 'calendar-day-header';
            header.textContent = day;
            calendarGrid.appendChild(header);
        });
        
        // Get first day of month and number of days
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
        
        // Get events for this month
        const events = getEventsForMonth(currentYear, currentMonth);
        
        // Add days from previous month
        for (let i = firstDay - 1; i >= 0; i--) {
            const day = document.createElement('div');
            day.className = 'calendar-day other-month';
            day.textContent = daysInPrevMonth - i;
            calendarGrid.appendChild(day);
        }
        
        // Add days of current month
        const today = new Date();
        for (let i = 1; i <= daysInMonth; i++) {
            const day = document.createElement('div');
            day.className = 'calendar-day';
            
            const dayNumber = document.createElement('div');
            dayNumber.className = 'day-number';
            dayNumber.textContent = i;
            day.appendChild(dayNumber);
            
            // Check if today
            if (i === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
                day.classList.add('today');
            }
            
            // Check for events on this day
            const dateKey = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            if (events[dateKey]) {
                const eventTypes = events[dateKey];
                const eventContainer = document.createElement('div');
                eventContainer.className = 'event-indicators';
                
                // Calculate total CO2 for the day
                let totalCO2 = 0;
                
                if (eventTypes.flights) {
                    day.classList.add('has-flight');
                    eventTypes.flights.forEach(flight => {
                        totalCO2 += parseFloat(flight.emissions) || 0;
                    });
                    
                    const flightIndicator = document.createElement('div');
                    flightIndicator.className = 'event-dot flight-dot';
                    flightIndicator.title = `${eventTypes.flights.length} flight(s)`;
                    eventContainer.appendChild(flightIndicator);
                }
                
                if (eventTypes.tasks) {
                    day.classList.add('has-event');
                    const taskIndicator = document.createElement('div');
                    taskIndicator.className = 'event-dot task-dot';
                    taskIndicator.title = `${eventTypes.tasks.length} task(s)`;
                    eventContainer.appendChild(taskIndicator);
                }
                
                if (eventTypes.flights && eventTypes.tasks) {
                    day.classList.add('has-multiple');
                }
                
                day.appendChild(eventContainer);
                
                // Add CO2 display if there are flights
                if (totalCO2 > 0) {
                    const co2Display = document.createElement('div');
                    co2Display.className = 'day-co2';
                    co2Display.textContent = `${totalCO2.toFixed(0)}kg`;
                    co2Display.title = `${totalCO2} kg CO₂`;
                    day.appendChild(co2Display);
                }
            }
            
            day.addEventListener('click', () => showDayEvents(dateKey, events[dateKey]));
            calendarGrid.appendChild(day);
        }
        
        // Add days from next month
        const totalCells = calendarGrid.children.length - 7; // Subtract headers
        const remainingCells = 42 - totalCells - 7; // 6 weeks * 7 days - headers
        for (let i = 1; i <= remainingCells; i++) {
            const day = document.createElement('div');
            day.className = 'calendar-day other-month';
            day.textContent = i;
            calendarGrid.appendChild(day);
        }
    }
    
    function getEventsForMonth(year, month) {
        const events = {};
        
        // Get scheduled flights from user-specific storage
        const flightsData = loadData('SF') || '[]';
        const flights = JSON.parse(flightsData);
        flights.forEach(flight => {
            const flightDate = new Date(flight.departureDateTime);
            if (flightDate.getFullYear() === year && flightDate.getMonth() === month) {
                const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(flightDate.getDate()).padStart(2, '0')}`;
                if (!events[dateKey]) events[dateKey] = {};
                if (!events[dateKey].flights) events[dateKey].flights = [];
                events[dateKey].flights.push(flight);
            }
        });
        
        // Get accepted tasks
        const acceptedTasks = loadData('AC') || '';
        if (acceptedTasks) {
            const taskIds = acceptedTasks.split(',').filter(t => t.trim());
            taskIds.forEach(taskId => {
                const taskData = loadData('AC' + taskId);
                if (taskData) {
                    try {
                        const task = JSON.parse(taskData);
                        if (task.dueDate) {
                            const taskDate = new Date(task.dueDate);
                            if (taskDate.getFullYear() === year && taskDate.getMonth() === month) {
                                const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(taskDate.getDate()).padStart(2, '0')}`;
                                if (!events[dateKey]) events[dateKey] = {};
                                if (!events[dateKey].tasks) events[dateKey].tasks = [];
                                events[dateKey].tasks.push(task);
                            }
                        }
                    } catch (e) {
                        console.error('Error parsing task data:', e);
                    }
                }
            });
        }
        
        return events;
    }
    
    function showDayEvents(dateKey, eventData) {
        if (!eventData) return;
        
        const date = new Date(dateKey + 'T00:00:00');
        const dateStr = date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric',
            year: 'numeric'
        });
        
        let message = `📅 Events for ${dateStr}\n\n`;
        let totalCO2 = 0;
        
        // Show flights
        if (eventData.flights && eventData.flights.length > 0) {
            message += `✈️ FLIGHTS (${eventData.flights.length}):\n`;
            eventData.flights.forEach((flight, index) => {
                const depTime = new Date(flight.departureDateTime);
                const timeStr = depTime.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit'
                });
                message += `\n${index + 1}. ${flight.flightNumber || 'Flight'}\n`;
                message += `   ${flight.from} → ${flight.to}\n`;
                message += `   Departure: ${timeStr}\n`;
                message += `   CO₂: ${flight.emissions} kg\n`;
                message += `   Status: ${flight.status || 'scheduled'}\n`;
                totalCO2 += parseFloat(flight.emissions) || 0;
            });
            message += '\n';
        }
        
        // Show tasks
        if (eventData.tasks && eventData.tasks.length > 0) {
            message += `✓ TASKS (${eventData.tasks.length}):\n`;
            eventData.tasks.forEach((task, index) => {
                message += `\n${index + 1}. ${task.title || task.name || 'Task'}\n`;
                if (task.description) {
                    message += `   ${task.description}\n`;
                }
                if (task.points) {
                    message += `   Points: ${task.points}\n`;
                }
            });
            message += '\n';
        }
        
        // Show total CO2
        if (totalCO2 > 0) {
            message += `\n🌍 Total CO₂ Impact: ${totalCO2.toFixed(1)} kg\n`;
        }
        
        alert(message);
    }
    
    function renderUpcomingEvents() {
        const upcomingList = document.getElementById('upcoming-list');
        upcomingList.innerHTML = '';
        
        const now = new Date();
        const flightsData = loadData('SF') || '[]';
        const flights = JSON.parse(flightsData);
        
        // Filter and sort upcoming flights
        const upcomingFlights = flights
            .filter(flight => new Date(flight.departureDateTime) >= now)
            .sort((a, b) => new Date(a.departureDateTime) - new Date(b.departureDateTime))
            .slice(0, 10);
        
        if (upcomingFlights.length === 0) {
            upcomingList.innerHTML = '<p class="no-events">No upcoming events</p>';
            return;
        }
        
        upcomingFlights.forEach(flight => {
            const eventItem = document.createElement('div');
            eventItem.className = 'event-item flight-item';
            
            const flightDate = new Date(flight.departureDateTime);
            const dateStr = flightDate.toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
            });
            const timeStr = flightDate.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit'
            });
            
            eventItem.innerHTML = `
                <p class="event-date">${dateStr} at ${timeStr}</p>
                <p class="event-title">✈️ Flight ${flight.flightNumber || ''}</p>
                <p class="event-details">${flight.from} → ${flight.to} | ${flight.emissions} kg CO₂</p>
            `;
            
            upcomingList.appendChild(eventItem);
        });
    }
    
    // Calendar navigation
    document.getElementById('prev-month').addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });
    
    document.getElementById('next-month').addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });
    
    // ============================================================================
    // CO2 CHART
    // ============================================================================
    
    function renderCO2Chart() {
        const canvas = document.getElementById('co2-chart');
        const ctx = canvas.getContext('2d');
        
        // Get week data
        let weekData = [];
        try {
            const rawData = loadData('C2W');
            if (rawData) {
                const parsed = JSON.parse(rawData);
                if (Array.isArray(parsed)) {
                    weekData = parsed.map(v => parseFloat(v) || 0);
                }
            }
        } catch (e) {
            console.error('Error parsing CO2 data:', e);
        }
        
        // Ensure we have 7 days of data
        while (weekData.length < 7) {
            weekData.push(0);
        }
        weekData = weekData.slice(0, 7);
        
        // Chart dimensions
        const padding = 40;
        const chartWidth = canvas.width - padding * 2;
        const chartHeight = canvas.height - padding * 2;
        const barWidth = chartWidth / 7 - 10;
        const maxValue = Math.max(...weekData, 10);
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw axes
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, canvas.height - padding);
        ctx.lineTo(canvas.width - padding, canvas.height - padding);
        ctx.stroke();
        
        // Draw bars
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        weekData.forEach((value, index) => {
            const x = padding + index * (chartWidth / 7) + 5;
            const barHeight = (value / maxValue) * chartHeight;
            const y = canvas.height - padding - barHeight;
            
            // Draw bar
            ctx.fillStyle = '#86b049';
            ctx.fillRect(x, y, barWidth, barHeight);
            
            // Draw value on top
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(value.toFixed(1), x + barWidth / 2, y - 5);
            
            // Draw day label
            ctx.fillText(days[index], x + barWidth / 2, canvas.height - padding + 20);
        });
        
        // Draw Y-axis label
        ctx.fillStyle = '#666';
        ctx.font = '14px Arial';
        ctx.textAlign = 'right';
        ctx.fillText('kg CO₂', padding - 5, padding - 10);
    }
    
    // ============================================================================
    // INITIALIZATION
    // ============================================================================
    
    loadDashboardStats();
    renderCalendar();
    renderUpcomingEvents();
    renderCO2Chart();
    checkFlightTasks();
    
    // Refresh data every minute and check for flight tasks
    setInterval(() => {
        loadDashboardStats();
        renderUpcomingEvents();
        renderCO2Chart();
        checkFlightTasks();
    }, 60000);
    
    // ============================================================================
    // FLIGHT TASK MANAGEMENT
    // ============================================================================
    
    function checkFlightTasks() {
        const flightsData = loadData('SF') || '[]';
        const scheduledFlights = JSON.parse(flightsData);
        const now = new Date();
        
        scheduledFlights.forEach(flight => {
            if (flight.status === 'scheduled') {
                const departureTime = new Date(flight.departureDateTime);
                
                // If flight departure is within the next hour, create task
                const timeUntilDeparture = departureTime - now;
                if (timeUntilDeparture <= 3600000 && timeUntilDeparture > 0) {
                    createFlightTask(flight);
                }
            }
        });
    }
    
    function createFlightTask(flight) {
        // Find next available AC number
        let nextNum = 0;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('AC')) {
                const num = parseInt(key.substring(2));
                if (num >= nextNum) nextNum = num + 1;
            }
        }
        
        const taskKey = 'AC' + nextNum;
        const departureTime = new Date(flight.departureDateTime);
        const arrivalTime = new Date(flight.arrivalDateTime);
        
        // Create task data
        const taskData = {
            title: `✈️ Flight ${flight.flightNumber}`,
            description: `${flight.fromCity} (${flight.from}) → ${flight.toCity} (${flight.to})`,
            departureTime: departureTime.toLocaleString(),
            arrivalTime: arrivalTime.toLocaleString(),
            emissions: flight.emissions,
            flightId: flight.id,
            status: 'in-flight',
            type: 'flight'
        };
        
        saveData(taskKey, JSON.stringify(taskData));
        
        // Update flight status
        const scheduledFlights = JSON.parse(localStorage.getItem('scheduledFlights') || '[]');
        const flightIndex = scheduledFlights.findIndex(f => f.id === flight.id);
        if (flightIndex !== -1) {
            scheduledFlights[flightIndex].status = 'in-flight';
            scheduledFlights[flightIndex].taskKey = taskKey;
            localStorage.setItem('scheduledFlights', JSON.stringify(scheduledFlights));
        }
        
        // Dispatch event to update task list on main page
        window.dispatchEvent(new StorageEvent('storage', {
            key: taskKey,
            newValue: JSON.stringify(taskData)
        }));
    }
});
