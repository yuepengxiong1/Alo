document.addEventListener('DOMContentLoaded', function() {
    // ============================================================================
    // US AIRPORTS DATA
    // ============================================================================
    const usAirports = [
        { code: 'JFK', city: 'New York', name: 'John F. Kennedy Intl' },
        { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles Intl' },
        { code: 'ORD', city: 'Chicago', name: "O'Hare Intl" },
        { code: 'ATL', city: 'Atlanta', name: 'Hartsfield-Jackson Intl' },
        { code: 'DFW', city: 'Dallas', name: 'Dallas/Fort Worth Intl' },
        { code: 'DEN', city: 'Denver', name: 'Denver Intl' },
        { code: 'SFO', city: 'San Francisco', name: 'San Francisco Intl' },
        { code: 'SEA', city: 'Seattle', name: 'Seattle-Tacoma Intl' },
        { code: 'LAS', city: 'Las Vegas', name: 'Harry Reid Intl' },
        { code: 'MCO', city: 'Orlando', name: 'Orlando Intl' },
        { code: 'MIA', city: 'Miami', name: 'Miami Intl' },
        { code: 'PHX', city: 'Phoenix', name: 'Phoenix Sky Harbor Intl' },
        { code: 'IAH', city: 'Houston', name: 'George Bush Intercontinental' },
        { code: 'BOS', city: 'Boston', name: 'Logan Intl' },
        { code: 'MSP', city: 'Minneapolis', name: 'Minneapolis-St. Paul Intl' },
        { code: 'DTW', city: 'Detroit', name: 'Detroit Metro Wayne County' },
        { code: 'PHL', city: 'Philadelphia', name: 'Philadelphia Intl' },
        { code: 'LGA', city: 'New York', name: 'LaGuardia' },
        { code: 'BWI', city: 'Baltimore', name: 'Baltimore/Washington Intl' },
        { code: 'SLC', city: 'Salt Lake City', name: 'Salt Lake City Intl' }
    ];

    const airlines = [
        { code: 'DL', name: 'Gamma' },
        { code: 'AA', name: 'UnitedStatesan' },
        { code: 'UA', name: 'Divided' },
        { code: 'SW', name: 'Northeast' }
    ];

    // ============================================================================
    // FLIGHT GENERATION
    // ============================================================================
    function calculateDistance(from, to) {
        // Simplified distance calculation based on airport codes
        const positions = {
            'JFK': { lat: 40.6413, lon: -73.7781 },
            'LAX': { lat: 33.9416, lon: -118.4085 },
            'ORD': { lat: 41.9742, lon: -87.9073 },
            'ATL': { lat: 33.6407, lon: -84.4277 },
            'DFW': { lat: 32.8998, lon: -97.0403 },
            'DEN': { lat: 39.8561, lon: -104.6737 },
            'SFO': { lat: 37.6213, lon: -122.3790 },
            'SEA': { lat: 47.4502, lon: -122.3088 },
            'LAS': { lat: 36.0840, lon: -115.1537 },
            'MCO': { lat: 28.4312, lon: -81.3081 },
            'MIA': { lat: 25.7959, lon: -80.2870 },
            'PHX': { lat: 33.4484, lon: -112.0740 },
            'IAH': { lat: 29.9902, lon: -95.3368 },
            'BOS': { lat: 42.3656, lon: -71.0096 },
            'MSP': { lat: 44.8848, lon: -93.2223 },
            'DTW': { lat: 42.2162, lon: -83.3554 },
            'PHL': { lat: 39.8729, lon: -75.2437 },
            'LGA': { lat: 40.7769, lon: -73.8740 },
            'BWI': { lat: 39.1774, lon: -76.6684 },
            'SLC': { lat: 40.7899, lon: -111.9791 }
        };

        const pos1 = positions[from] || positions['JFK'];
        const pos2 = positions[to] || positions['LAX'];

        const R = 3959; // Earth's radius in miles
        const dLat = (pos2.lat - pos1.lat) * Math.PI / 180;
        const dLon = (pos2.lon - pos1.lon) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                  Math.cos(pos1.lat * Math.PI / 180) * Math.cos(pos2.lat * Math.PI / 180) *
                  Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }

    function calculateEmissions(distance, stops) {
        // Base emissions: ~0.2 kg CO2 per mile
        let baseEmissions = distance * 0.2;
        // Each stop adds takeoff/landing emissions
        const stopPenalty = stops * 15;
        return Math.round(baseEmissions + stopPenalty);
    }

    function generateStops(distance) {
        if (distance < 500) return 0; // Short flights: nonstop
        if (distance < 1500) return Math.random() < 0.7 ? 0 : 1;
        if (distance < 2500) return Math.random() < 0.3 ? 0 : (Math.random() < 0.6 ? 1 : 2);
        return Math.floor(Math.random() * 3); // Long flights: 0-2 stops
    }

    function generateLayoverAirports(from, to, numStops) {
        if (numStops === 0) return [];
        const potential = usAirports.filter(a => a.code !== from && a.code !== to);
        const layovers = [];
        for (let i = 0; i < numStops; i++) {
            const airport = potential[Math.floor(Math.random() * potential.length)];
            layovers.push(airport.code);
        }
        return layovers;
    }

    function generateDepartureTime(category) {
        const times = {
            'morning': ['6:00 AM', '7:30 AM', '8:45 AM', '9:15 AM', '10:30 AM'],
            'afternoon': ['12:00 PM', '1:15 PM', '2:30 PM', '3:45 PM', '4:00 PM'],
            'evening': ['5:30 PM', '6:45 PM', '7:15 PM', '8:00 PM', '9:30 PM'],
            'night': ['10:00 PM', '11:15 PM', '11:45 PM', '12:30 AM', '1:00 AM']
        };
        const options = times[category];
        return options[Math.floor(Math.random() * options.length)];
    }

    function calculateArrivalTime(departureTime, durationMinutes) {
        const [time, period] = departureTime.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
        
        // Convert to 24-hour format
        if (period === 'PM' && hours !== 12) hours += 12;
        if (period === 'AM' && hours === 12) hours = 0;
        
        // Add duration
        minutes += durationMinutes;
        hours += Math.floor(minutes / 60);
        minutes = minutes % 60;
        hours = hours % 24;
        
        // Convert back to 12-hour format
        const newPeriod = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        return `${displayHours}:${minutes.toString().padStart(2, '0')} ${newPeriod}`;
    }

    function calculateDuration(distance, stops) {
        // Base flight time: ~400 mph average
        const flightMinutes = Math.round((distance / 400) * 60);
        // Add layover time
        const layoverMinutes = stops * 45; // 45 min per stop
        return flightMinutes + layoverMinutes;
    }

    function formatDuration(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours}h ${mins}m`;
    }

    function generateFlightNumber(airlineCode) {
        const flightNum = Math.floor(Math.random() * 9000) + 1000;
        return `${airlineCode}${flightNum}`;
    }

    function generateAircraft() {
        const aircraft = [
            'Boeing 737-800',
            'Boeing 737 MAX 8',
            'Airbus A320',
            'Airbus A321',
            'Boeing 757-200',
            'Boeing 767-300',
            'Airbus A319',
            'Embraer E175'
        ];
        return aircraft[Math.floor(Math.random() * aircraft.length)];
    }

    function generateFlightDate() {
        // Generate random date within next 60 days
        const today = new Date();
        const randomDays = Math.floor(Math.random() * 60);
        const flightDate = new Date(today);
        flightDate.setDate(today.getDate() + randomDays);
        return flightDate.toISOString().split('T')[0]; // YYYY-MM-DD format
    }

    function generateFlights(count = 15) {
        const flights = [];
        for (let i = 0; i < count; i++) {
            const fromAirport = usAirports[Math.floor(Math.random() * usAirports.length)];
            let toAirport = usAirports[Math.floor(Math.random() * usAirports.length)];
            while (toAirport.code === fromAirport.code) {
                toAirport = usAirports[Math.floor(Math.random() * usAirports.length)];
            }

            const airline = airlines[Math.floor(Math.random() * airlines.length)];
            const distance = calculateDistance(fromAirport.code, toAirport.code);
            const stops = generateStops(distance);
            const layovers = generateLayoverAirports(fromAirport.code, toAirport.code, stops);
            const emissions = calculateEmissions(distance, stops);
            
            // Price calculation: base + distance + stops
            const basePrice = 100;
            const pricePerMile = 0.15;
            const stopPenalty = stops * 50;
            const price = Math.round(basePrice + (distance * pricePerMile) + stopPenalty + (Math.random() * 100 - 50));

            // Random departure time category
            const timeCategories = ['morning', 'afternoon', 'evening', 'night'];
            const departureTimeCategory = timeCategories[Math.floor(Math.random() * timeCategories.length)];
            
            // Generate flight date and times
            const departureDate = generateFlightDate();
            const departureTime = generateDepartureTime(departureTimeCategory);
            const durationMinutes = calculateDuration(distance, stops);
            
            // Calculate departure and arrival datetime
            const departureDateTime = createDateTime(departureDate, departureTime);
            const arrivalDateTime = new Date(departureDateTime.getTime() + durationMinutes * 60000);
            const arrivalDate = arrivalDateTime.toISOString().split('T')[0];
            const arrivalTime = formatTime(arrivalDateTime);
            
            const flightNumber = generateFlightNumber(airline.code);
            const aircraft = generateAircraft();

            flights.push({
                id: `flight-${i + 1}`,
                provider: airline.name,
                providerCode: airline.code,
                flightNumber: flightNumber,
                from: fromAirport.code,
                fromCity: fromAirport.city,
                fromName: fromAirport.name,
                to: toAirport.code,
                toCity: toAirport.city,
                toName: toAirport.name,
                stops: stops,
                layovers: layovers,
                price: price,
                emissions: emissions,
                departureTimeCategory: departureTimeCategory,
                departureDate: departureDate,
                departureTime: departureTime,
                departureDateTime: departureDateTime,
                arrivalDate: arrivalDate,
                arrivalTime: arrivalTime,
                arrivalDateTime: arrivalDateTime,
                duration: formatDuration(durationMinutes),
                durationMinutes: durationMinutes,
                distance: Math.round(distance),
                aircraft: aircraft
            });
        }
        return flights;
    }

    // ============================================================================
    // FILTER STATE
    // ============================================================================
    let allFlights = generateFlights(20);
    let filteredFlights = [...allFlights];
    let customFlights = []; // Store user-added custom flights

    const filters = {
        airlines: [],
        stops: null,
        times: [],
        maxPrice: 2000,
        eco: 'all',
        departureAirport: '', // Filter by selected departure airport
        departureDate: '' // Filter by specific departure date
    };

    // ============================================================================
    // DOM REFERENCES
    // ============================================================================
    const flightList = document.getElementById('flight-list');
    const priceRange = document.getElementById('flight-filter-price-range');
    const priceValue = document.getElementById('flight-filter-price-value');
    const departureAirportSelect = document.getElementById('departure-airport');
    const departureDateFilter = document.getElementById('departure-date-filter');
    const customFlightForm = document.getElementById('custom-flight-form');

    // ============================================================================
    // RENDER FUNCTIONS
    // ============================================================================
    function createFlightCard(flight) {
        const card = document.createElement('div');
        card.className = 'flightCard';
        card.id = flight.id;

        // Header section - Airline & Flight Number
        const header = document.createElement('div');
        header.className = 'flightCardHeader';
        
        const airlineInfo = document.createElement('div');
        airlineInfo.className = 'flightAirlineInfo';
        
        const airlineLogo = document.createElement('div');
        airlineLogo.className = 'flightAirlineLogo';
        airlineLogo.textContent = flight.providerCode;
        
        const airlineDetails = document.createElement('div');
        airlineDetails.className = 'flightAirlineDetails';
        
        const airlineName = document.createElement('div');
        airlineName.className = 'flightAirlineName';
        airlineName.textContent = flight.provider;
        
        const flightNum = document.createElement('div');
        flightNum.className = 'flightNumber';
        flightNum.textContent = `Flight ${flight.flightNumber}`;
        
        airlineDetails.appendChild(airlineName);
        airlineDetails.appendChild(flightNum);
        airlineInfo.appendChild(airlineLogo);
        airlineInfo.appendChild(airlineDetails);
        
        const aircraftInfo = document.createElement('div');
        aircraftInfo.className = 'flightAircraft';
        aircraftInfo.textContent = `✈️ ${flight.aircraft}`;
        
        header.appendChild(airlineInfo);
        header.appendChild(aircraftInfo);

        // Main flight info section
        const mainInfo = document.createElement('div');
        mainInfo.className = 'flightCardMain';
        
        // Left: Departure
        const departure = document.createElement('div');
        departure.className = 'flightTimeBlock';
        departure.innerHTML = `
            <div class="flightDate">${formatDisplayDate(flight.departureDate)}</div>
            <div class="flightTime">${flight.departureTime}</div>
            <div class="flightAirportCode">${flight.from}</div>
            <div class="flightCityName">${flight.fromCity}</div>
        `;
        
        // Center: Route & Duration
        const routeInfo = document.createElement('div');
        routeInfo.className = 'flightRouteInfo';
        
        const duration = document.createElement('div');
        duration.className = 'flightDuration';
        duration.textContent = flight.duration;
        
        const routeLine = document.createElement('div');
        routeLine.className = 'flightRouteLine';
        
        const routeTrack = document.createElement('div');
        routeTrack.className = 'flightRouteTrack';
        
        // Add stops to track
        flight.layovers.forEach((layover, idx) => {
            const stop = document.createElement('span');
            stop.className = 'flightStop';
            stop.title = layover;
            stop.dataset.code = layover;
            routeTrack.appendChild(stop);
        });
        
        routeLine.appendChild(routeTrack);
        
        const stopsInfo = document.createElement('div');
        stopsInfo.className = 'flightStopsInfo';
        if (flight.stops === 0) {
            stopsInfo.textContent = 'Nonstop';
            stopsInfo.classList.add('nonstop');
        } else {
            stopsInfo.textContent = `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`;
            if (flight.layovers.length > 0) {
                stopsInfo.textContent += ` (${flight.layovers.join(', ')})`;
            }
        }
        
        routeInfo.appendChild(duration);
        routeInfo.appendChild(routeLine);
        routeInfo.appendChild(stopsInfo);
        
        // Right: Arrival
        const arrival = document.createElement('div');
        arrival.className = 'flightTimeBlock';
        arrival.innerHTML = `
            <div class="flightDate">${formatDisplayDate(flight.arrivalDate)}</div>
            <div class="flightTime">${flight.arrivalTime}</div>
            <div class="flightAirportCode">${flight.to}</div>
            <div class="flightCityName">${flight.toCity}</div>
        `;
        
        mainInfo.appendChild(departure);
        mainInfo.appendChild(routeInfo);
        mainInfo.appendChild(arrival);

        // Footer section - Price, Emissions, Distance
        const footer = document.createElement('div');
        footer.className = 'flightCardFooter';
        
        const details = document.createElement('div');
        details.className = 'flightDetails';
        
        const distance = document.createElement('div');
        distance.className = 'flightDistance';
        distance.innerHTML = `<span class="flightDetailLabel">Distance:</span> ${flight.distance} mi`;
        
        const emissions = document.createElement('div');
        emissions.className = 'flightEmissions';
        emissions.innerHTML = `<span class="flightDetailLabel">CO₂:</span> ${flight.emissions} kg`;
        
        details.appendChild(distance);
        details.appendChild(emissions);
        
        const priceSection = document.createElement('div');
        priceSection.className = 'flightPriceSection';
        
        const price = document.createElement('div');
        price.className = 'flightPrice';
        price.textContent = `$${flight.price}`;
        
        const selectBtn = document.createElement('button');
        selectBtn.className = 'flightSelectBtn';
        selectBtn.textContent = 'Select Flight';
        selectBtn.addEventListener('click', () => handleFlightSelect(flight));
        
        priceSection.appendChild(price);
        priceSection.appendChild(selectBtn);
        
        footer.appendChild(details);
        footer.appendChild(priceSection);

        card.appendChild(header);
        card.appendChild(mainInfo);
        card.appendChild(footer);

        return card;
    }

    function formatDisplayDate(dateStr) {
        const date = new Date(dateStr + 'T00:00:00');
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    }

    function createDateTime(dateStr, timeStr) {
        // Convert 12-hour time to 24-hour format
        const [time, period] = timeStr.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
        
        if (period === 'PM' && hours !== 12) hours += 12;
        if (period === 'AM' && hours === 12) hours = 0;
        
        const time24h = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
        
        // Create Date object
        return new Date(`${dateStr}T${time24h}:00`);
    }

    function formatTime(dateObj) {
        const hours = dateObj.getHours();
        const minutes = dateObj.getMinutes();
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        return `${displayHours}:${String(minutes).padStart(2, '0')} ${period}`;
    }

    function renderFlights() {
        // Clear existing flights (keep template)
        const existingFlights = flightList.querySelectorAll('.flightCard');
        existingFlights.forEach(card => card.remove());

        if (filteredFlights.length === 0) {
            const noResults = document.createElement('div');
            noResults.style.cssText = 'padding: 2rem; text-align: center; color: var(--text-secondary); font-size: 1.2rem;';
            noResults.textContent = 'No flights match your filters. Try adjusting your criteria.';
            flightList.insertBefore(noResults, flightList.firstChild);
            return;
        }

        // Sort alphabetically by airline name (provider)
        const sorted = [...filteredFlights].sort((a, b) => {
            return a.provider.localeCompare(b.provider);
        });

        sorted.forEach(flight => {
            const card = createFlightCard(flight);
            // Add user-added class if this is a custom flight
            if (flight.isCustom) {
                card.classList.add('user-added');
            }
            flightList.insertBefore(card, flightList.querySelector('#flight-card-template'));
        });
    }

    // ============================================================================
    // FILTER LOGIC
    // ============================================================================
    function applyFilters() {
        // Combine generated flights and custom flights
        const combinedFlights = [...allFlights, ...customFlights];
        
        filteredFlights = combinedFlights.filter(flight => {
            // Date filter
            if (filters.departureDate && flight.departureDate !== filters.departureDate) {
                return false;
            }
            // Departure airport filter
            if (filters.departureAirport && flight.from !== filters.departureAirport) {
                return false;
            }
            
            // Airline filter
            if (filters.airlines.length > 0 && !filters.airlines.includes(flight.providerCode)) {
                return false;
            }

            // Stops filter
            if (filters.stops !== null) {
                if (filters.stops === 'nonstop' && flight.stops !== 0) return false;
                if (filters.stops === '1' && flight.stops !== 1) return false;
                if (filters.stops === '2plus' && flight.stops < 2) return false;
            }

            // Time filter
            if (filters.times.length > 0 && !filters.times.includes(flight.departureTimeCategory)) {
                return false;
            }

            // Price filter
            if (flight.price > filters.maxPrice) {
                return false;
            }

            // Eco filter
            if (filters.eco === 'low' && flight.emissions >= 100) return false;
            if (filters.eco === 'medium' && (flight.emissions < 100 || flight.emissions > 200)) return false;
            if (filters.eco === 'high' && flight.emissions <= 200) return false;

            return true;
        });

        renderFlights();
    }

    // ============================================================================
    // EVENT LISTENERS FOR FILTERS
    // ============================================================================
    
    // Airline checkboxes
    document.querySelectorAll('#flight-filter-airlines input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                filters.airlines.push(this.value);
            } else {
                filters.airlines = filters.airlines.filter(code => code !== this.value);
            }
            applyFilters();
        });
    });

    // Stops radio buttons
    document.querySelectorAll('#flight-filter-stops input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', function() {
            filters.stops = this.value;
            applyFilters();
        });
    });

    // Time checkboxes
    document.querySelectorAll('#flight-filter-times input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                filters.times.push(this.value);
            } else {
                filters.times = filters.times.filter(time => time !== this.value);
            }
            applyFilters();
        });
    });

    // Price range slider
    if (priceRange) {
        priceRange.addEventListener('input', function() {
            filters.maxPrice = parseInt(this.value);
            if (priceValue) {
                priceValue.textContent = `$${filters.maxPrice}`;
            }
            applyFilters();
        });
    }

    // Eco filter radio buttons
    document.querySelectorAll('.flight-filter-eco input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', function() {
            filters.eco = this.value;
            applyFilters();
        });
    });

    // Departure airport filter
    if (departureAirportSelect) {
        departureAirportSelect.addEventListener('change', function() {
            filters.departureAirport = this.value;
            applyFilters();
        });
    }

    // Departure date filter
    if (departureDateFilter) {
        departureDateFilter.addEventListener('change', function() {
            filters.departureDate = this.value;
            applyFilters();
        });
    }

    // Custom flight form submission
    if (customFlightForm) {
        customFlightForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const airline = document.getElementById('custom-airline').value;
            const flightNumber = document.getElementById('custom-flight-number').value;
            const aircraft = document.getElementById('custom-aircraft').value;
            const fromCode = document.getElementById('custom-from').value;
            const toCode = document.getElementById('custom-to').value;
            const departureDate = document.getElementById('custom-departure-date').value;
            const departureTime = document.getElementById('custom-departure-time').value;
            const durationHours = parseInt(document.getElementById('custom-duration-hours').value);
            const durationMinutes = parseInt(document.getElementById('custom-duration-minutes').value);
            const stops = parseInt(document.getElementById('custom-stops').value);
            const price = parseInt(document.getElementById('custom-price').value);
            
            // Get airport details
            const fromAirport = usAirports.find(a => a.code === fromCode);
            const toAirport = usAirports.find(a => a.code === toCode);
            
            if (!fromAirport || !toAirport) {
                alert('Invalid airport selection');
                return;
            }
            
            // Calculate distance and emissions
            const distance = Math.round(calculateDistance(fromCode, toCode));
            const emissions = calculateEmissions(distance, stops);
            
            // Calculate arrival datetime
            const totalMinutes = (durationHours * 60) + durationMinutes;
            const departureDateTime = createDateTime(departureDate, departureTime);
            const arrivalDateTime = new Date(departureDateTime.getTime() + totalMinutes * 60000);
            const arrivalDate = arrivalDateTime.toISOString().split('T')[0];
            const arrivalTime = formatTime(arrivalDateTime);
            
            // Determine time category
            let timeCategory = 'morning';
            const [time, period] = departureTime.split(' ');
            const [hours] = time.split(':').map(Number);
            const hour24 = period === 'PM' && hours !== 12 ? hours + 12 : (period === 'AM' && hours === 12 ? 0 : hours);
            
            if (hour24 >= 6 && hour24 < 12) timeCategory = 'morning';
            else if (hour24 >= 12 && hour24 < 17) timeCategory = 'afternoon';
            else if (hour24 >= 17 && hour24 < 22) timeCategory = 'evening';
            else timeCategory = 'night';
            
            // Create custom flight object
            const customFlight = {
                id: 'custom-' + Date.now(),
                provider: airline,
                providerCode: flightNumber.substring(0, 2).toUpperCase(),
                flightNumber: flightNumber,
                aircraft: aircraft,
                from: fromCode,
                fromCity: fromAirport.city,
                fromName: fromAirport.name,
                to: toCode,
                toCity: toAirport.city,
                toName: toAirport.name,
                departureDate: departureDate,
                departureTime: departureTime,
                departureDateTime: departureDateTime,
                arrivalDate: arrivalDate,
                arrivalTime: arrivalTime,
                arrivalDateTime: arrivalDateTime,
                duration: `${durationHours}h ${durationMinutes}m`,
                distance: distance,
                stops: stops,
                layovers: [],
                emissions: emissions,
                price: price,
                timeCategory: timeCategory,
                isCustom: true
            };
            
            // Add to custom flights array
            customFlights.push(customFlight);
            
            // Reset form
            customFlightForm.reset();
            
            // Show success message
            alert(`✅ Flight ${flightNumber} added successfully!\n\nYour custom flight will appear in the flight list with a special highlight.`);
            
            // Re-apply filters to show new flight
            applyFilters();
        });
    }

    // ============================================================================
    // FLIGHT SELECTION & CO2 TRACKING
    // ============================================================================
    function handleFlightSelect(flight) {
        // Use the flight's scheduled departure date and time directly
        const departureDate = flight.departureDate;
        const departureTime = flight.departureTime;
        
        // Create departure datetime using flight's scheduled date and time
        const departureDateTime = flight.departureDateTime;
        
        // Calculate arrival datetime
        const arrivalDateTime = flight.arrivalDateTime;
        
        const confirmation = `
╔════════════════════════════════════════════════════╗
║           FLIGHT CONFIRMATION                      ║
╠════════════════════════════════════════════════════╣
║ Flight: ${flight.flightNumber.padEnd(40)} ║
║ Airline: ${flight.provider.padEnd(39)} ║
║ Aircraft: ${flight.aircraft.padEnd(38)} ║
╠════════════════════════════════════════════════════╣
║ Departure: ${(flight.departureDate + ' ' + flight.departureTime).padEnd(37)} ║
║   ${flight.fromCity} (${flight.from})${' '.repeat(43 - flight.fromCity.length - flight.from.length)}║
║   ${flight.fromName.padEnd(47)}║
║                                                    ║
║ Arrival: ${(flight.arrivalDate + ' ' + flight.arrivalTime).padEnd(39)} ║
║   ${flight.toCity} (${flight.to})${' '.repeat(43 - flight.toCity.length - flight.to.length)}║
║   ${flight.toName.padEnd(47)}║
╠════════════════════════════════════════════════════╣
║ Duration: ${flight.duration.padEnd(38)} ║
║ Distance: ${flight.distance} miles${' '.repeat(39 - String(flight.distance).length - 6)}║
║ Stops: ${flight.stops} stop${flight.stops !== 1 ? 's' : ' '}${' '.repeat(41 - String(flight.stops).length - 6)}║
${flight.layovers.length > 0 ? `║ Layovers: ${flight.layovers.join(', ').padEnd(38)}║\n` : ''}╠════════════════════════════════════════════════════╣
║ Price: $${String(flight.price).padEnd(42)} ║
║ ⚠️  CO₂ Emissions: ${flight.emissions} kg CO₂e${' '.repeat(29 - String(flight.emissions).length)}║
╠════════════════════════════════════════════════════╣
║ This flight will be scheduled for the selected    ║
║ date and will appear in your calendar. 🗓️          ║
║ It will auto-complete when the flight is over.    ║
╚════════════════════════════════════════════════════╝

Accept this flight?
        `.trim();

        if (confirm(confirmation)) {
            // Schedule flight to calendar using user-specific storage
            const scheduledFlightsData = loadData('SF') || '[]';
            const scheduledFlights = JSON.parse(scheduledFlightsData);
            const scheduledFlight = {
                id: 'flight_' + Date.now(),
                flightNumber: flight.flightNumber,
                provider: flight.provider,
                from: flight.from,
                fromCity: flight.fromCity,
                fromName: flight.fromName,
                to: flight.to,
                toCity: flight.toCity,
                toName: flight.toName,
                departureDateTime: departureDateTime.toISOString(),
                arrivalDateTime: arrivalDateTime.toISOString(),
                duration: flight.duration,
                emissions: flight.emissions,
                price: flight.price,
                status: 'scheduled'
            };
            
            scheduledFlights.push(scheduledFlight);
            saveData('SF', JSON.stringify(scheduledFlights));

            alert(`✈️ Flight scheduled successfully!\n\nDeparture: ${departureDateTime.toLocaleString()}\nArrival: ${arrivalDateTime.toLocaleString()}\n\nThis flight will appear in your calendar and automatically move to your tasks on the departure date.\n\n${flight.emissions} kg CO₂ will be tracked when the flight is completed.`);
            
            // Redirect to dashboard
            window.location.href = './dashboard.html';
        }
    }

    // ============================================================================
    // INITIALIZATION
    // ============================================================================
    renderFlights();
    
    console.log('Flights Handler initialized');
    console.log(`Generated ${allFlights.length} flights`);
});
