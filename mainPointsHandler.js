document.addEventListener('DOMContentLoaded', function() {
    // ============================================================================
    // DOM ELEMENT REFERENCES
    // ============================================================================
    const tasksList = document.getElementById('tasks');
    const completedBox = document.getElementById('completed-box');
    const progressBar = document.querySelector('.progress-bar');
    const progressContainer = document.querySelector('.progress-container');
    const objectList = document.getElementById('object-list');
    const currentPointsLabel = document.getElementById('current-points');
    const maxPointsLabel = document.getElementById('max-points');
    const progressPercentageLabel = document.getElementById('progress-percentage');

    // ============================================================================
    // STATE VARIABLES
    // ============================================================================
    let currentLevel = 1;
    let currentPoints = 0;
    let totalPoints = 0;
    let pointsNeeded = 50;

    // ============================================================================
    // TASK DATA
    // ============================================================================

    
    const allTasks = [
        { taskIdentifier: 'A', id: "meatless_meal", name: "Meatless Monday", desc: "Swap one beef-based meal for a plant-based option today.", emissions: 3.0, points: 10, 
          education: "Beef production is one of the most carbon-intensive foods. A single pound of beef requires approximately 1,800 gallons of water and generates 27kg of CO2e. Cattle farming contributes to deforestation, methane emissions, and enormous land use. By choosing plant-based alternatives like beans, lentils, or tofu, you're reducing demand for industrial livestock farming. If everyone skipped beef one day per week, it would be equivalent to taking 7.6 million cars off the road annually!",
          howTo: "1. Choose one meal today where you'd normally eat beef\n2. Replace it with a plant-based protein like beans, lentils, tofu, tempeh, or chickpeas\n3. Try familiar dishes: veggie burgers, bean burritos, lentil soup, or stir-fried tofu\n4. Season well with spices and herbs for flavor\n5. Enjoy your meal knowing you've saved significant resources!" },
        { taskIdentifier: 'B', id: "cold_laundry", name: "Cold Wash Laundry", desc: "Wash a full load of laundry using cold water.", emissions: 0.5, points: 5,
          education: "Approximately 90% of the energy used by washing machines goes to heating water. Modern detergents work effectively in cold water, making hot water unnecessary for most loads. Cold washing also helps preserve fabric colors and extends clothing lifespan. If every household switched to cold water, the U.S. could save enough energy to power 1 million homes for a year. Cold washing prevents microfiber pollution better too, as heat damages synthetic fabrics.",
          howTo: "1. Gather a full load of laundry (don't waste water on partial loads)\n2. Add cold-water compatible detergent to dispenser\n3. Set washing machine temperature to 'Cold' or 'Tap Cold'\n4. Select your normal wash cycle\n5. Start the machine and let it complete\n6. Dry as usual—you're done!" },
        { taskIdentifier: 'C', id: "line_dry", name: "Line Dry", desc: "Air-dry a full load of laundry instead of using the dryer.", emissions: 0.9, points: 10,
          education: "Clothes dryers are among the most energy-intensive household appliances, consuming about 6% of residential electricity in the U.S. Line drying uses zero electricity and harnesses free solar and wind energy. It also extends the life of your clothes by reducing wear from high heat and tumbling. The UV rays from sunlight naturally disinfect and brighten fabrics. If you line-dried just one load per week for a year, you'd prevent about 400 lbs of CO2 emissions.",
          howTo: "1. After washing, shake out each garment to reduce wrinkles\n2. Hang clothes on a clothesline, drying rack, or hangers\n3. Space items apart for air circulation\n4. Hang pants by the waistband, shirts by shoulders\n5. Place in a sunny, breezy spot if possible\n6. Leave for 2-6 hours depending on weather and fabric thickness\n7. Bring in when fully dry—fresh air scent included!" },
        { taskIdentifier: 'D', id: "short_shower", name: "Speedy Shower", desc: "Cut your shower time by 5 minutes today.", emissions: 0.7, points: 5,
          education: "The average shower uses 2.5 gallons of water per minute. That water must be heated, which requires significant energy—typically from natural gas or electricity. A 5-minute reduction saves 12.5 gallons of heated water, preventing both water waste and energy consumption. In regions with water scarcity, this conservation is critical. Additionally, water treatment and distribution infrastructure has its own carbon footprint. Shorter showers mean less strain on municipal water systems and reduced energy for water heating.",
          howTo: "1. Before showering, set a timer for 5 minutes less than usual\n2. Have everything ready: soap, shampoo, towel\n3. Wet yourself quickly and turn off water while soaping up (optional but extra effective)\n4. Rinse efficiently\n5. Turn off water as soon as you're done\n6. Consider using a waterproof speaker to play a short playlist as your timer!" },
        { taskIdentifier: 'E', id: "bike_errand", name: "Bike That Errand", desc: "Bike or walk for a short errand (≈3 miles roundtrip).", emissions: 1.1, points: 15,
          education: "Cars emit approximately 404 grams of CO2 per mile. Short trips are especially inefficient because engines run cold and burn more fuel. Bicycles produce zero emissions and require no fuel beyond the food you eat. Bikes also reduce traffic congestion, noise pollution, and the need for parking infrastructure. Manufacturing a bike produces 5% of the emissions of manufacturing a car. Plus, active transportation improves your health, reducing healthcare system burdens and associated emissions.",
          howTo: "1. Identify an errand within 3 miles: grocery store, post office, friend's house\n2. Check your bike: tires inflated, brakes working, chain lubricated\n3. Wear a helmet and bring a lock\n4. Bring a backpack or basket for carrying items\n5. Plan a safe route using bike lanes or quiet streets\n6. Enjoy the ride and fresh air!\n7. Lock your bike securely at your destination" },
        { taskIdentifier: 'F', id: "inflate_tires", name: "Top Up Tires", desc: "Inflate car tires to recommended PSI to improve efficiency.", emissions: 0.3, points: 5,
          education: "Under-inflated tires increase rolling resistance, forcing your engine to work harder and burn more fuel. Properly inflated tires can improve fuel efficiency by up to 3%, which translates to significant CO2 reductions over time. The U.S. Department of Energy estimates that 1.25 billion gallons of fuel are wasted annually due to under-inflated tires. Proper tire pressure also extends tire life, reducing the environmental impact of tire manufacturing and disposal. Check pressure monthly for best results!",
          howTo: "1. Find recommended PSI on sticker inside driver's door jamb or owner's manual\n2. Check tire pressure when tires are cold (not driven recently)\n3. Use a tire pressure gauge to measure each tire\n4. If low, add air at gas station or with home compressor\n5. Check pressure again to ensure it matches recommended PSI\n6. Don't forget the spare tire!\n7. Repeat monthly for best results" },
        { taskIdentifier: 'G', id: "telecommute", name: "Work From Home", desc: "Telecommute for a day to skip your car commute.", emissions: 3.0, points: 20,
          education: "The average American commutes 16 miles each way to work, burning about 1.5 gallons of gas daily. Working from home eliminates these emissions entirely. Beyond direct fuel savings, telecommuting reduces road wear, traffic congestion, and the need for parking infrastructure. Studies show that if employees who could work remotely did so just half the time, it would reduce greenhouse gas emissions equivalent to taking the entire New York State workforce off the road. It also saves time and reduces stress!",
          howTo: "1. Check with your employer about remote work policies\n2. Choose a day when in-person presence isn't required\n3. Set up a comfortable workspace at home\n4. Ensure you have reliable internet and necessary equipment\n5. Communicate your availability to coworkers\n6. Maintain regular work hours and productivity\n7. Enjoy the commute savings—time, money, and emissions!" },
        { taskIdentifier: 'H', id: "public_transit", name: "Transit Commute", desc: "Use public transport for your commute today.", emissions: 2.4, points: 15,
          education: "Public transportation produces, on average, 95% less CO2 per passenger mile than single-occupancy vehicles. Buses and trains carry dozens or hundreds of people using the same amount of infrastructure a few cars would need. A full bus takes approximately 40 cars off the road. Transit also reduces urban sprawl, preserves green spaces, and decreases the need for massive parking lots. Communities with robust public transit have lower per-capita emissions and better air quality.",
          howTo: "1. Look up bus/train routes and schedules to your destination\n2. Download your city's transit app for real-time updates\n3. Purchase a ticket, pass, or load fare card\n4. Arrive at stop/station 5 minutes early\n5. Board when your bus/train arrives\n6. Use travel time to read, listen to music, or relax\n7. Exit at your stop—you've avoided traffic and parking hassles!" },
        { taskIdentifier: 'I', id: "carpool", name: "Carpool Crew", desc: "Carpool with at least one other person for a trip.", emissions: 1.2, points: 10,
          education: "Carpooling immediately cuts per-person emissions in half with just one passenger, and by two-thirds with two passengers. It reduces the number of vehicles on the road, decreasing traffic congestion and wear on infrastructure. Fewer cars mean less demand for parking, roads, and fuel. Carpooling also builds community connections and saves money on gas and vehicle maintenance. If average commuters carpooled just twice a week, U.S. emissions would drop by millions of tons annually.",
          howTo: "1. Ask a coworker, neighbor, or friend with a similar route\n2. Agree on pickup time and location\n3. Coordinate who drives (alternate days to share costs)\n4. Set ground rules: music preferences, stops, etc.\n5. Pick up your passenger(s) on time\n6. Enjoy conversation or shared commute time\n7. Consider using carpool apps like Waze Carpool or local groups" },
        { taskIdentifier: 'J', id: "batch_errands", name: "Batch Errands", desc: "Combine errands into one efficient trip.", emissions: 0.8, points: 10,
          education: "Cold starts and short trips are highly inefficient—your car's engine burns up to twice as much fuel before reaching optimal temperature. Batching errands into one trip keeps the engine warm and efficient. Route planning reduces total miles driven and prevents unnecessary backtracking. This practice also saves time and reduces wear on your vehicle. Studies show that trip chaining can reduce fuel consumption by 15-20% compared to making multiple separate trips throughout the week.",
          howTo: "1. List all errands you need to do this week\n2. Group errands by location/area\n3. Plan the most efficient route to minimize backtracking\n4. Start with the farthest destination, work your way back\n5. Complete all errands in one trip\n6. Avoid making separate trips throughout the week\n7. Use Google Maps or Waze to optimize your route" },
        { taskIdentifier: 'K', id: "reusable_bottle", name: "Refill & Go", desc: "Use a reusable bottle and skip a single-use plastic bottle.", emissions: 0.1, points: 5,
          education: "Producing a single plastic water bottle generates 82.8 grams of CO2e—more than the weight of the bottle itself. Most plastic bottles are made from petroleum, a fossil fuel. Only 9% of plastic ever produced has been recycled; the rest ends up in landfills or oceans. Manufacturing reusable bottles has upfront emissions, but they break even after just 20 uses. Bottled water also requires energy for transportation. Tap water, when safe, has a fraction of the environmental footprint and costs practically nothing.",
          howTo: "1. Choose a reusable water bottle (stainless steel, glass, or BPA-free plastic)\n2. Wash and fill it with tap water or filtered water\n3. Carry it with you throughout the day\n4. Refill at water fountains, sinks, or refill stations\n5. When tempted to buy bottled water, use your reusable bottle instead\n6. Wash regularly to keep it clean\n7. Make it a daily habit!" },
        { taskIdentifier: 'L', id: "fix_leak", name: "Fix That Drip", desc: "Repair a leaky faucet or showerhead.", emissions: 0.2, points: 10,
          education: "A faucet leaking one drip per second wastes over 3,000 gallons annually—enough to fill a swimming pool. Heating that wasted water consumes significant energy. Water treatment, distribution, and heating all have carbon footprints. Fixing leaks conserves both water and energy while reducing strain on municipal infrastructure. In drought-prone areas, this conservation is especially critical. The EPA estimates that household leaks waste nearly 1 trillion gallons nationwide each year—enough to supply 11 million homes!",
          howTo: "1. Identify the leaky faucet or showerhead\n2. Turn off the water supply to that fixture\n3. For faucets: usually just need to replace the washer or O-ring\n4. For showerheads: tighten connections or replace washer\n5. Use plumber's tape on threaded connections\n6. Turn water back on and check for leaks\n7. If unsure, watch a YouTube tutorial or call a plumber\n8. Most fixes cost under $5 and take 15 minutes!" },
        { taskIdentifier: 'M', id: "unplug_idle", name: "Vampire Slayers", desc: "Unplug idle chargers and devices when not in use.", emissions: 0.05, points: 5,
          education: "'Vampire power' or 'phantom load' refers to electricity consumed by devices when they're turned off but still plugged in. This accounts for 5-10% of residential energy use. Chargers, TVs, game consoles, and kitchen appliances are common culprits. Nationally, standby power costs Americans billions in wasted electricity annually and generates millions of tons of CO2. Using power strips makes it easy to cut power to multiple devices at once. Even small savings add up—eliminating vampire power could power 11 million homes!",
          howTo: "1. Identify devices that stay plugged in: phone chargers, laptop chargers, TV, game console\n2. Unplug chargers when not actively charging\n3. Use power strips for multiple devices\n4. Turn off power strips when devices aren't in use\n5. Look for standby lights - if it's glowing, it's drawing power\n6. Unplug rarely-used appliances: coffee maker, toaster, etc.\n7. Make it a nightly habit to unplug before bed" },
        { taskIdentifier: 'N', id: "pressure_cooker", name: "Fast Cook", desc: "Use a pressure cooker or microwave instead of an oven.", emissions: 0.4, points: 5,
          education: "Ovens are energy hogs, using 2-3 times more electricity than pressure cookers or microwaves for the same cooking task. Pressure cookers use steam and pressure to cook food up to 70% faster, reducing energy consumption dramatically. Microwaves heat food directly rather than heating the surrounding air, making them highly efficient. Both methods also keep your kitchen cooler, reducing air conditioning needs in warm weather. Switching cooking methods for just one meal per week can save significant energy over a year.",
          howTo: "1. Choose a dish you'd normally bake: casserole, rice, vegetables, chicken\n2. For pressure cooker: add ingredients with liquid, seal lid, set timer\n3. For microwave: use microwave-safe dish, cover, cook in intervals\n4. Pressure cooker cooks beans in 20 min vs. 2 hours on stove\n5. Microwave reheats leftovers in minutes vs. 20+ min in oven\n6. Both methods preserve nutrients better than long cooking\n7. Clean up is easier with less baked-on food!" },
        { taskIdentifier: 'O', id: "replace_filter", name: "Fresh Filter", desc: "Replace/clean your HVAC or AC filter for better efficiency.", emissions: 0.2, points: 5,
          education: "A clogged HVAC filter forces your system to work harder, increasing energy use by up to 15%. Heating and cooling account for nearly half of home energy consumption, making efficiency crucial. Clean filters improve air quality by trapping dust, pollen, and pollutants. They also extend the life of your HVAC system, reducing the environmental impact of manufacturing and disposing of replacement units. The EPA recommends checking filters monthly and replacing them every 1-3 months depending on usage.",
          howTo: "1. Turn off your HVAC system\n2. Locate the filter (usually in return air vent or furnace)\n3. Remove the old filter and note its size (e.g., 16x25x1)\n4. Check if it's reusable (wash and dry) or disposable (replace)\n5. Install new/clean filter with airflow arrow pointing correct direction\n6. Mark your calendar to check again in 1-3 months\n7. Turn system back on—enjoy better airflow and efficiency!" },
        { taskIdentifier: 'P', id: "lower_thermostat", name: "Cozy-Efficient", desc: "Lower your heating thermostat by 2°F for the day.", emissions: 0.6, points: 10,
          education: "For every degree you lower your thermostat in winter, you save about 1% on heating costs and emissions. A 2°F reduction is barely noticeable with proper clothing and blankets but cuts energy use significantly. Heating accounts for about 42% of home energy bills in cold climates. If every household lowered their thermostat by 2°F, the U.S. would save enough energy to power millions of homes. Programmable thermostats make this even easier by automatically adjusting temperatures when you're asleep or away.",
          howTo: "1. Check your current thermostat setting\n2. Lower it by 2°F (e.g., from 72°F to 70°F)\n3. Put on a cozy sweater or hoodie\n4. Use a blanket while sitting\n5. Wear warm socks or slippers\n6. You'll adjust to the temperature in 15-20 minutes\n7. Keep it lower overnight for even more savings\n8. Consider a programmable thermostat for automatic adjustments" },
        { taskIdentifier: 'Q', id: "use_fan", name: "Breeze Before AC", desc: "Use a fan instead of AC for comfort where possible.", emissions: 0.2, points: 5,
          education: "Air conditioners consume 10-20 times more electricity than ceiling or box fans. Fans cool people (not rooms) through evaporative cooling and air circulation, making them highly efficient. Air conditioning contributes to urban heat islands and uses refrigerants that are potent greenhouse gases if leaked. In moderate weather, fans can provide comfort without AC at all. Running a fan costs pennies per day compared to dollars for AC. Strategic fan use can extend the period before AC is necessary each year.",
          howTo: "1. On moderate days (under 80°F), turn off AC\n2. Open windows for cross-ventilation if outside air is cooler\n3. Turn on ceiling fan or place box fan in room\n4. Set fan to rotate counter-clockwise in summer (pushes air down)\n5. Position fan to create airflow across your body\n6. Wear light, breathable clothing\n7. Use fans in bedrooms at night for comfortable sleep\n8. Save AC for truly hot days (85°F+)" },
        { taskIdentifier: 'R', id: "plant_shade_tree", name: "Plant a Shade Tree", desc: "Plant a native shade tree to reduce future cooling needs.", emissions: 5.0, points: 25,
          education: "Trees are carbon sequestration champions—a mature tree absorbs about 48 lbs of CO2 per year. Strategically placed shade trees can reduce home cooling costs by 20-50% by blocking solar heat. Trees also cool neighborhoods through evapotranspiration, combating urban heat islands. They filter air pollutants, provide wildlife habitat, prevent soil erosion, and improve mental health. Native trees require less water and maintenance while supporting local ecosystems. A single tree planted today will sequester tons of CO2 over its lifetime while providing decades of cooling benefits.",
          howTo: "1. Research native trees for your climate zone\n2. Choose a spot on west or south side of home for maximum shade\n3. Call 811 to check for underground utilities before digging\n4. Dig a hole 2-3 times wider than root ball, same depth\n5. Remove tree from container, loosen roots gently\n6. Place tree in hole, backfill with soil, water thoroughly\n7. Add mulch around base (not touching trunk)\n8. Water deeply weekly for first year\n9. Watch your tree grow for decades to come!" },
        { taskIdentifier: 'S', id: "switch_led", name: "Bright Ideas", desc: "Replace two incandescent bulbs with LEDs.", emissions: 0.5, points: 10,
          education: "LED bulbs use 75% less energy than incandescents and last 25 times longer. Lighting accounts for about 10% of home electricity use. A single LED bulb can prevent 1,000 lbs of CO2 emissions over its lifetime compared to incandescents. LEDs also produce less heat, reducing cooling costs in summer. The reduced replacement frequency means less manufacturing waste and fewer resources consumed. If every American home replaced just one bulb with an LED, we'd save enough energy to power 3 million homes and prevent $600 million in energy costs annually.",
          howTo: "1. Identify two frequently-used incandescent bulbs in your home\n2. Check the wattage (usually 60W or 100W)\n3. Buy LED equivalents (9W LED = 60W incandescent brightness)\n4. Turn off power to light fixture\n5. Let old bulb cool, then unscrew it\n6. Screw in new LED bulb\n7. Turn power back on\n8. Enjoy bright light that lasts 15+ years and uses 75% less energy!" },
        { taskIdentifier: 'T', id: "compost_kitchen", name: "Kitchen Compost", desc: "Start or add to a compost bin with today's food scraps.", emissions: 0.5, points: 15,
          education: "When food waste breaks down in landfills without oxygen, it produces methane—a greenhouse gas 25 times more potent than CO2. Composting creates aerobic decomposition, releasing only CO2 (which plants absorb). Food waste comprises 30-40% of the U.S. food supply, or 80 million tons annually. Compost enriches soil, reduces the need for chemical fertilizers (which require fossil fuels to produce), retains moisture, and prevents erosion. Home composting also reduces waste collection truck trips, saving fuel. Rich compost helps gardens thrive, supporting local food production.",
          howTo: "1. Get a compost bin (outdoor pile, tumbler, or countertop container)\n2. Collect food scraps: fruit/veggie peels, coffee grounds, eggshells, bread\n3. Avoid: meat, dairy, oils (attract pests and smell bad)\n4. Add scraps to bin along with 'browns' (dry leaves, paper, cardboard)\n5. Keep ratio roughly 2:1 browns to greens\n6. Turn or mix occasionally to aerate\n7. Keep moist but not soggy\n8. In 2-6 months, you'll have rich compost for plants!" },
        { taskIdentifier: 'U', id: "bring_bag", name: "Bag Hero", desc: "Bring a reusable bag and skip single-use bags.", emissions: 0.02, points: 5,
          education: "Americans use 100 billion plastic bags annually—that's 300+ bags per person. Each plastic bag requires petroleum to manufacture and takes 500-1,000 years to decompose. Paper bags seem greener but actually require more energy to produce and generate more emissions during manufacturing. Reusable bags break even after just 4-11 uses depending on material. Plastic bags clog waterways, harm marine life, and break down into microplastics that contaminate ecosystems. Many end up in oceans, where they're mistaken for food by wildlife. Reusable bags are sturdier, hold more, and eliminate this waste entirely.",
          howTo: "1. Keep reusable bags in your car, by the door, or in your daily bag\n2. Before shopping, grab your reusable bags\n3. At checkout, tell cashier you have your own bags\n4. Pack your groceries in reusable bags\n5. Bring bags back to car for next trip\n6. Wash bags occasionally to keep them clean\n7. Pro tip: keep bags in car so you never forget them!\n8. Some stores give discounts for bringing your own bags" }
    ].map(t => ({
        ...t,
        image: `/images/tasks/${t.id}.png`,
        defaultImage: '/images/defaultimage.png'
    }));

    // ============================================================================
    // UTILITY FUNCTIONS
    // ============================================================================
    function showEducationPopup(task) {
        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'education-overlay';
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'education-modal';
        
        // Create close button
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '×';
        closeBtn.className = 'education-close';
        
        // Create content
        const title = document.createElement('h2');
        title.textContent = task.name;
        
        const subtitle = document.createElement('p');
        subtitle.className = 'subtitle';
        subtitle.textContent = task.desc;
        
        const impact = document.createElement('div');
        impact.className = 'impact-box';
        impact.innerHTML = `
            <strong>Environmental Impact:</strong><br>
            <span class="emissions">${task.emissions} kg CO₂e saved</span><br>
            <span class="points">≈ ${task.points} points</span>
        `;
        
        const education = document.createElement('p');
        education.className = 'education-text';
        education.textContent = task.education || 'Environmental information coming soon!';
        
        // Add how-to instructions if available
        let howToSection;
        if (task.howTo) {
            howToSection = document.createElement('div');
            howToSection.className = 'how-to-section';
            howToSection.style.marginTop = '20px';
            howToSection.style.padding = '15px';
            howToSection.style.backgroundColor = 'var(--bg-primary)';
            howToSection.style.borderRadius = '8px';
            howToSection.style.borderLeft = '4px solid var(--accent-green)';
            
            const howToTitle = document.createElement('h3');
            howToTitle.textContent = '📋 How to Complete This Task:';
            howToTitle.style.margin = '0 0 10px 0';
            howToTitle.style.color = 'var(--accent-green)';
            
            const howToText = document.createElement('pre');
            howToText.className = 'how-to-steps';
            howToText.textContent = task.howTo;
            howToText.style.whiteSpace = 'pre-wrap';
            howToText.style.fontFamily = 'inherit';
            howToText.style.margin = '0';
            howToText.style.lineHeight = '1.6';
            
            howToSection.appendChild(howToTitle);
            howToSection.appendChild(howToText);
        }
        
        // Assemble modal
        modal.appendChild(closeBtn);
        modal.appendChild(title);
        modal.appendChild(subtitle);
        modal.appendChild(impact);
        modal.appendChild(education);
        if (howToSection) {
            modal.appendChild(howToSection);
        }
        overlay.appendChild(modal);
        
        // Close handlers
        const closeModal = () => {
            document.body.removeChild(overlay);
            document.body.style.overflow = '';
        };
        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
        
        // Add to page
        document.body.style.overflow = 'hidden';
        document.body.appendChild(overlay);
    }

    function getPlantStage(level) {
        const stages = ['Seedling', 'Sprout', 'Sapling', 'Young Tree', 'Adult Tree'];
        return stages[Math.min(level - 1, stages.length - 1)];
    }

    function getRandomTasks(arr, count) {
        const shuffled = arr.slice().sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    // ============================================================================
    // CO2 TRACKING MODULE
    // ============================================================================
    (function initCO2Tracking() {
        const $ = (id) => document.getElementById(id);
        const elCountdown = $("status-countdown");
        const elDay = $("status-day-of-week");
        const elToday = $("status-co2-today");
        const elWeekAvg = $("status-co2-week-avg");
        const elLastWeek = $("status-co2-last-week");

        function formatKg(n) {
            if (n == null || isNaN(n)) return "0 kg CO₂";
            const v = Number(n);
            const str = v < 10 ? v.toFixed(1) : Math.round(v).toString();
            return str + " kg CO₂";
        }

        function nowLocaleDay() {
            try {
                return new Date().toLocaleDateString(undefined, { weekday: "long" });
            } catch {
                return ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay()];
            }
        }

        function msToHMS(ms) {
            let total = Math.max(0, Math.floor(ms / 1000));
            const h = Math.floor(total / 3600);
            total %= 3600;
            const m = Math.floor(total / 60);
            const s = total % 60;
            const pad = (n) => String(n).padStart(2, "0");
            return `${pad(h)}:${pad(m)}:${pad(s)}`;
        }

        function nextLocalMidnight() {
            const d = new Date();
            const next = new Date(d);
            next.setHours(24, 0, 0, 0);
            return next;
        }

        function updateCountdown() {
            const diff = nextLocalMidnight() - new Date();
            if (elCountdown) elCountdown.textContent = msToHMS(diff);
        }

        function readCo2Data() {
            let today = Number(loadData("C2T") || 0);
            let weekArr = [];
            try {
                const raw = loadData("C2W");
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed)) {
                        weekArr = parsed.filter((x) => typeof x === "number" && isFinite(x));
                    }
                }
            } catch {}
            let lastWeek = Number(loadData("C2L") || 0);
            const weekAvg = weekArr.length > 0 ? weekArr.reduce((a, b) => a + b, 0) / weekArr.length : 0;
            return { today, weekAvg, lastWeek };
        }

        function paint() {
            if (elDay) elDay.textContent = nowLocaleDay();
            const { today, weekAvg, lastWeek } = readCo2Data();
            if (elToday) elToday.textContent = formatKg(today);
            if (elWeekAvg) elWeekAvg.textContent = formatKg(weekAvg);
            if (elLastWeek) elLastWeek.textContent = formatKg(lastWeek);
        }

        paint();
        updateCountdown();

        const intervalId = setInterval(updateCountdown, 1000);
        const refreshId = setInterval(paint, 60_000);

        window.addEventListener("storage", (e) => {
            if (e.key && ["co2Today", "co2Week", "co2LastWeek"].includes(e.key)) paint();
        });

        window.addEventListener("beforeunload", () => {
            clearInterval(intervalId);
            clearInterval(refreshId);
        });
    })();

    // ============================================================================
    // UI SETUP FUNCTIONS
    // ============================================================================
    function injectObjectListStyles() {
        if (document.getElementById('object-list-card-styles')) return;
        const css = ``;
        const style = document.createElement('style');
        style.id = 'object-list-card-styles';
        style.textContent = css;
        document.head.appendChild(style);
    }

    function setupProgressLabel() {
        if (!progressContainer) return;
        const progressMeta = document.createElement('div');
        progressMeta.className = 'progress-meta';

        if (currentPointsLabel && maxPointsLabel && progressPercentageLabel) {
            progressMeta.appendChild(currentPointsLabel);
            progressMeta.appendChild(document.createTextNode(' / '));
            progressMeta.appendChild(maxPointsLabel);
            progressMeta.appendChild(document.createTextNode(' ('));
            progressMeta.appendChild(progressPercentageLabel);
            progressMeta.appendChild(document.createTextNode(')'));
        }

        progressContainer.appendChild(progressMeta);

        Array.from(progressContainer.childNodes).forEach(n => {
            if (n.nodeType === Node.TEXT_NODE && n.textContent.trim()) {
                progressContainer.removeChild(n);
            }
        });
    }

    // ============================================================================
    // PROGRESS & LEVEL FUNCTIONS
    // ============================================================================
    function updatePlantImage() {
        const plantImage = document.getElementById('plant-image');
        if (plantImage) {
            plantImage.src = `/images/levels/Level${currentLevel}.png`;
            plantImage.alt = `Plant at level ${currentLevel} - ${getPlantStage(currentLevel)}`;
        }
    }

    function updateLevelProgressBar() {
        totalPoints += currentPoints;
        const percentage = (currentPoints / pointsNeeded) * 100;
        progressBar.style.width = Math.min(percentage, 100) + '%';
        currentPointsLabel.textContent = currentPoints;
        maxPointsLabel.textContent = pointsNeeded;
        progressPercentageLabel.textContent = Math.round(percentage) + '%';

        if (currentPoints >= pointsNeeded) {
            currentLevel++;
            currentPoints = currentPoints - pointsNeeded;
            pointsNeeded = pointsNeeded * 2;
            
            // Save updated level, points, total points, and points needed
            saveData('LV', String(currentLevel));
            saveData('PS', String(currentPoints));
            saveData('TP', String(totalPoints));
            saveData('PN', String(pointsNeeded));
            
            alert('Level Up! You are now level ' + currentLevel + '! Next level requires ' + pointsNeeded + ' points.');
            let newPercentage = (currentPoints / pointsNeeded) * 100;
            progressBar.style.width = Math.min(newPercentage, 100) + '%';
            progressPercentageLabel.textContent = Math.round(newPercentage) + '%';
            currentPointsLabel.textContent = currentPoints;
            maxPointsLabel.textContent = pointsNeeded;
            document.getElementById('current-level').textContent = currentLevel;
            document.getElementById('plant-stage').textContent = getPlantStage(currentLevel);
            updatePlantImage();
            updateLevelProgressBar();
        }
        updatePlantImage();
    }

    // ============================================================================
    // TASK CARD CREATION
    // ============================================================================
    function createTaskCard(task) {
        const li = document.createElement('li');
        li.className = 'object-card';
        li.dataset.id = task.id;
        li.dataset.name = task.name;
        li.dataset.points = String(task.points);

        const inner = document.createElement('div');
        inner.className = 'card-inner';

        // Front face
        const front = document.createElement('div');
        front.className = 'card-face card-front';
        const img = document.createElement('img');
        img.alt = task.name;
        img.loading = 'lazy';
        
        // Try multiple image formats
        const extensions = ['png', 'webp', 'jpg', 'jpeg'];
        let currentIndex = 0;
        
        function tryNextExtension() {
            if (currentIndex < extensions.length) {
                img.src = `/images/tasks/${task.id}.${extensions[currentIndex]}`;
                currentIndex++;
            } else {
                img.src = task.defaultImage; // Use default if all fail
            }
        }
        
        img.onerror = tryNextExtension;
        tryNextExtension(); // Start with first extension
        const frontLabel = document.createElement('div');
        frontLabel.className = 'card-front-label';
        frontLabel.textContent = task.name;
        const overlay = document.createElement('div');
        overlay.className = 'card-overlay';
        overlay.textContent = task.name;
        front.appendChild(img);
        front.appendChild(frontLabel);
        front.appendChild(overlay);

        // Back face
        const back = document.createElement('div');
        back.className = 'card-face card-back';
        const title = document.createElement('div');
        title.className = 'card-title';
        title.textContent = task.name;
        const desc = document.createElement('div');
        desc.className = 'card-desc';
        desc.textContent = task.desc;
        const meta = document.createElement('div');
        meta.className = 'card-meta';
        const emission = document.createElement('span');
        emission.textContent = `~${task.emissions} kg CO2e saved`;
        const pts = document.createElement('span');
        pts.textContent = `${task.points} pts`;
        meta.appendChild(emission);
        meta.appendChild(pts);
        const infoBtn = document.createElement('button');
        infoBtn.className = 'info-task';
        infoBtn.type = 'button';
        infoBtn.innerHTML = '!';
        infoBtn.title = 'Learn more about this task';
        infoBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showEducationPopup(task);
        });
        
        const accept = document.createElement('button');
        accept.className = 'accept-task';
        accept.type = 'button';
        accept.textContent = 'Accept Task';
        back.appendChild(infoBtn);
        back.appendChild(title);
        back.appendChild(desc);
        back.appendChild(meta);
        back.appendChild(accept);

        inner.appendChild(front);
        inner.appendChild(back);
        li.appendChild(inner);
        return li;
    }

    function createTaskItem(name, id, points) {
        const li = document.createElement('li');
        li.className = 'main-task-row';
        li.dataset.id = id;
        li.dataset.points = points;
        
        // Find the task description and add it as a tooltip
        const task = allTasks.find(t => t.id === id);
        if (task && task.desc) {
            li.title = task.desc;
        }

        const infoBtn = document.createElement('button');
        infoBtn.className = 'task-info-btn';
        infoBtn.type = 'button';
        infoBtn.innerHTML = '!';
        infoBtn.title = 'Learn why this matters';
        if (task) {
            infoBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                showEducationPopup(task);
            });
        }

        const nameDiv = document.createElement('div');
        nameDiv.className = 'main-task-name';
        nameDiv.appendChild(infoBtn);
        const nameText = document.createElement('span');
        nameText.textContent = name + ' (' + points + ' pts)';
        nameDiv.appendChild(nameText);

        const controlsDiv = document.createElement('div');
        controlsDiv.className = 'main-task-controls';

        const decBtn = document.createElement('button');
        decBtn.textContent = '-';
        decBtn.className = 'main-dec-btn';

        const miniBarContainer = document.createElement('div');
        miniBarContainer.className = 'main-mini-progress-container';
        const miniBar = document.createElement('div');
        miniBar.className = 'main-mini-progress-bar';
        miniBar.style.width = '0%';
        miniBarContainer.appendChild(miniBar);

        const incBtn = document.createElement('button');
        incBtn.textContent = '+';
        incBtn.className = 'main-inc-btn';

        let progress = 0;
        const maxProgress = 100;
        const step = 100;

        function updateBar() {
            miniBar.style.width = progress + '%';
            if (progress >= maxProgress) {
                incBtn.style.display = 'none';
                miniBarContainer.style.display = 'none';
                finishBtn.style.display = 'inline-block';
            } else {
                incBtn.style.display = 'inline-block';
                miniBarContainer.style.display = 'inline-block';
                finishBtn.style.display = 'none';
            }
            decBtn.disabled = progress <= 0;
        }

        const finishBtn = document.createElement('button');
        finishBtn.textContent = 'Finish';
        finishBtn.className = 'main-finish-btn';
        finishBtn.style.display = 'none';

        incBtn.addEventListener('click', function() {
            if (progress < maxProgress) {
                progress += step;
                if (progress > maxProgress) progress = maxProgress;
                updateBar();
            }
        });

        decBtn.addEventListener('click', function() {
            if (progress > 0) {
                progress -= step;
                if (progress < 0) progress = 0;
                updateBar();
            }
        });

        finishBtn.addEventListener('click', function() {
            // Find the task to get emissions data
            const task = allTasks.find(t => t.id === id);
            
            li.remove();
            const completedLi = document.createElement('li');
            completedLi.textContent = name + ' (+' + points + ' pts)';
            completedBox.insertBefore(completedLi, completedBox.firstChild);
            currentPoints += parseInt(points);
            updateLevelProgressBar();
            
            // Update CO2 tracking
            if (task && task.emissions) {
                // Get current CO2 saved today
                let co2Today = Number(loadData("C2T") || 0);
                co2Today += task.emissions;
                saveData("C2T", String(co2Today));
                
                // Update weekly array
                try {
                    let weekArr = [];
                    const raw = loadData("C2W");
                    if (raw) {
                        const parsed = JSON.parse(raw);
                        if (Array.isArray(parsed)) {
                            weekArr = parsed;
                        }
                    }
                    
                    // Update or add today's value (assuming index 0 is today)
                    if (weekArr.length === 0) {
                        weekArr = [co2Today];
                    } else {
                        weekArr[0] = co2Today;
                    }
                    
                    saveData("C2W", JSON.stringify(weekArr));
                } catch (e) {
                    console.error("Error updating weekly CO2:", e);
                }
                
                // Trigger storage event to update status bar
                window.dispatchEvent(new StorageEvent('storage', {
                    key: 'co2Today',
                    newValue: String(co2Today)
                }));
            }
            
            // Save to UserAuth - CompletedTasks and PlantScore
            if (task && task.taskIdentifier) {
                // Remove from accepted tasks (find and remove the entry)
                const highestAccepted = parseInt(loadData('HA') || '0');
                for (let i = 1; i <= highestAccepted; i++) {
                    if (loadData('AC' + i) === task.taskIdentifier) {
                        removeEntry('AC', i);
                        break;
                    }
                }
                
                // Add to completed tasks
                let completedTasks = loadData('CT') || '';
                if (completedTasks) {
                    completedTasks += ',' + task.taskIdentifier;
                } else {
                    completedTasks = String(task.taskIdentifier);
                }
                saveData('CT', completedTasks);
                
                // Update PlantScore (current points), Level, TotalPoints, and PointsNeeded
                saveData('PS', String(currentPoints));
                saveData('LV', String(currentLevel));
                saveData('TP', String(totalPoints));
                saveData('PN', String(pointsNeeded));
            }
        });

        controlsDiv.appendChild(decBtn);
        controlsDiv.appendChild(miniBarContainer);
        controlsDiv.appendChild(incBtn);
        controlsDiv.appendChild(finishBtn);
        li.appendChild(nameDiv);
        li.appendChild(controlsDiv);

        updateBar();
        return li;
    }

    // Create special task item for flight tasks
    function createFlightTaskItem(flightData, storageKey) {
        const li = document.createElement('li');
        li.className = 'main-task-row flight-task';
        li.dataset.flightId = flightData.flightId;
        
        const nameDiv = document.createElement('div');
        nameDiv.className = 'main-task-name';
        const nameText = document.createElement('span');
        nameText.textContent = flightData.title;
        nameDiv.appendChild(nameText);
        
        const detailsDiv = document.createElement('div');
        detailsDiv.className = 'flight-task-details';
        detailsDiv.textContent = flightData.description;
        detailsDiv.style.fontSize = '0.85em';
        detailsDiv.style.color = '#666';
        
        const controlsDiv = document.createElement('div');
        controlsDiv.className = 'main-task-controls';
        
        const finishBtn = document.createElement('button');
        finishBtn.textContent = 'Flight Completed';
        finishBtn.className = 'main-finish-btn';
        
        // Check if flight has arrived
        const arrivalTime = new Date(flightData.arrivalTime);
        const now = new Date();
        
        if (now >= arrivalTime) {
            finishBtn.style.display = 'inline-block';
        } else {
            finishBtn.style.display = 'none';
            const statusText = document.createElement('span');
            statusText.textContent = 'In flight...';
            statusText.style.color = '#4CAF50';
            statusText.style.fontSize = '0.9em';
            controlsDiv.appendChild(statusText);
            
            // Set interval to check if flight has landed
            const checkInterval = setInterval(() => {
                const currentTime = new Date();
                if (currentTime >= arrivalTime) {
                    statusText.remove();
                    finishBtn.style.display = 'inline-block';
                    clearInterval(checkInterval);
                }
            }, 30000); // Check every 30 seconds
        }
        
        finishBtn.addEventListener('click', function() {
            li.remove();
            
            // Add to completed list
            const completedLi = document.createElement('li');
            completedLi.textContent = flightData.title + ' (+' + flightData.emissions + ' kg CO₂)';
            completedBox.insertBefore(completedLi, completedBox.firstChild);
            
            // Add CO2 emissions
            let co2Today = Number(loadData("C2T") || 0);
            co2Today += flightData.emissions;
            saveData("C2T", String(co2Today));
            
            // Update weekly array
            try {
                let weekArr = [];
                const raw = loadData("C2W");
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed)) {
                        weekArr = parsed;
                    }
                }
                
                if (weekArr.length === 0) {
                    weekArr = [co2Today];
                } else {
                    weekArr[0] = co2Today;
                }
                
                saveData("C2W", JSON.stringify(weekArr));
            } catch (e) {
                console.error("Error updating weekly CO2:", e);
            }
            
            // Trigger storage event to update status bar
            window.dispatchEvent(new StorageEvent('storage', {
                key: 'co2Today',
                newValue: String(co2Today)
            }));
            
            // Remove from storage
            removeEntry('AC', parseInt(storageKey.substring(2)));
            
            // Update flight status in scheduledFlights
            const scheduledFlights = JSON.parse(localStorage.getItem('scheduledFlights') || '[]');
            const flightIndex = scheduledFlights.findIndex(f => f.id === flightData.flightId);
            if (flightIndex !== -1) {
                scheduledFlights[flightIndex].status = 'completed';
                localStorage.setItem('scheduledFlights', JSON.stringify(scheduledFlights));
            }
        });
        
        controlsDiv.appendChild(finishBtn);
        li.appendChild(nameDiv);
        li.appendChild(detailsDiv);
        li.appendChild(controlsDiv);

        return li;
    }

    // ============================================================================
    // EVENT HANDLERS
    // ============================================================================
    objectList.addEventListener('click', function(e) {
        const acceptBtn = e.target.closest('.accept-task');
        if (acceptBtn) {
            const card = acceptBtn.closest('li.object-card');
            if (!card) return;
            const name = card.dataset.name;
            const id = card.dataset.id;
            const points = parseInt(card.dataset.points || '0', 10);
            
            // Find task and save to accepted list
            const task = allTasks.find(t => t.id === id);
            if (task && task.taskIdentifier) {
                // Get the next available index for accepted tasks
                const highestAccepted = parseInt(loadData('HA') || '0');
                const nextIndex = highestAccepted + 1;
                saveData('AC' + nextIndex, task.taskIdentifier);
            }
            
            const newTask = createTaskItem(name, id, points);
            tasksList.appendChild(newTask);
            card.remove();
            return;
        }

        const cardShell = e.target.closest('li.object-card');
        if (cardShell) {
            cardShell.classList.toggle('flipped');
        }
    });

    // ============================================================================
    // DATA PERSISTENCE FUNCTIONS
    // ============================================================================
    function loadSavedData() {
        // Load PlantScore (currentPoints)
        const savedPoints = loadData('PS');
        if (savedPoints) {
            currentPoints = parseInt(savedPoints) || 0;
        }
        
        // Load Level
        const savedLevel = loadData('LV');
        if (savedLevel) {
            currentLevel = parseInt(savedLevel) || 1;
            // Recalculate pointsNeeded based on saved level
            pointsNeeded = 50;
            for (let i = 1; i < currentLevel; i++) {
                pointsNeeded *= 2;
            }
        }
        
        // Load TotalPoints
        const savedTotalPoints = loadData('TP');
        if (savedTotalPoints) {
            totalPoints = parseInt(savedTotalPoints) || 0;
        }
        
        // Load PointsNeeded (override calculated value if stored)
        const savedPointsNeeded = loadData('PN');
        if (savedPointsNeeded) {
            pointsNeeded = parseInt(savedPointsNeeded) || 50;
        }
        
        // Load accepted tasks and restore accepted list
        const highestAccepted = parseInt(loadData('HA') || '0');
        for (let i = 1; i <= highestAccepted; i++) {
            const taskIdentifier = loadData('AC' + i);
            if (taskIdentifier) {
                // Check if it's a flight task (stored as JSON)
                try {
                    const flightData = JSON.parse(taskIdentifier);
                    if (flightData.type === 'flight') {
                        // Create flight task item
                        const flightItem = createFlightTaskItem(flightData, 'AC' + i);
                        tasksList.appendChild(flightItem);
                        continue;
                    }
                } catch (e) {
                    // Not JSON, treat as normal task
                }
                
                // Normal task
                const task = allTasks.find(t => t.taskIdentifier === taskIdentifier);
                if (task) {
                    const taskItem = createTaskItem(task.name, task.id, task.points);
                    tasksList.appendChild(taskItem);
                }
            }
        }
        
        // Load completed tasks and restore completed list
        const completedTasks = loadData('CT');
        if (completedTasks && completedBox) {
            const taskIdentifiers = completedTasks.split(',').filter(n => n.trim());
            // Iterate in reverse order to show most recent first (matching finish button behavior)
            for (let i = taskIdentifiers.length - 1; i >= 0; i--) {
                const task = allTasks.find(t => t.taskIdentifier === taskIdentifiers[i]);
                if (task) {
                    const completedLi = document.createElement('li');
                    completedLi.textContent = task.name + ' (+' + task.points + ' pts)';
                    completedBox.appendChild(completedLi);
                }
            }
        }
        
        // Update UI elements
        if (document.getElementById('current-level')) {
            document.getElementById('current-level').textContent = currentLevel;
        }
        if (document.getElementById('plant-stage')) {
            document.getElementById('plant-stage').textContent = getPlantStage(currentLevel);
        }
        
        // Update plant image based on loaded level
        updatePlantImage();
    }

    // ============================================================================
    // INITIALIZATION
    // ============================================================================
    injectObjectListStyles();
    setupProgressLabel();
    objectList.classList.add('cards-mode');
    
    // Load saved data
    loadSavedData();

    // Collect all accepted task identifiers
    const acceptedIdentifiers = new Set();
    const highestAccepted = parseInt(loadData('HA') || '0');
    for (let i = 1; i <= highestAccepted; i++) {
        const taskId = loadData('AC' + i);
        if (taskId) acceptedIdentifiers.add(taskId);
    }
    
    // Collect all completed task identifiers
    const completedTasks = loadData('CT') || '';
    const completedIdentifiers = new Set(
        completedTasks.split(',').filter(t => t.trim())
    );
    
    // Filter out tasks that are already accepted or completed
    const availableTasks = allTasks.filter(task => 
        !acceptedIdentifiers.has(task.taskIdentifier) && 
        !completedIdentifiers.has(task.taskIdentifier)
    );
    
    const selectedTasks = getRandomTasks(availableTasks, 10);
    selectedTasks.forEach(task => {
        objectList.appendChild(createTaskCard(task));
    });

    updateLevelProgressBar();
});
