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
        { taskIdentifier: 'A', id: "meatless_meal", name: "Meatless Monday", desc: "Swap one beef-based meal for a plant-based option today.", emissions: 3.0, points: 10 },
        { taskIdentifier: 'B', id: "cold_laundry", name: "Cold Wash Laundry", desc: "Wash a full load of laundry using cold water.", emissions: 0.5, points: 5 },
        { taskIdentifier: 'C', id: "line_dry", name: "Line Dry", desc: "Air-dry a full load of laundry instead of using the dryer.", emissions: 0.9, points: 10 },
        { taskIdentifier: 'D', id: "short_shower", name: "Speedy Shower", desc: "Cut your shower time by 5 minutes today.", emissions: 0.7, points: 5 },
        { taskIdentifier: 'E', id: "bike_errand", name: "Bike That Errand", desc: "Bike or walk for a short errand (≈3 miles roundtrip).", emissions: 1.1, points: 15 },
        { taskIdentifier: 'F', id: "inflate_tires", name: "Top Up Tires", desc: "Inflate car tires to recommended PSI to improve efficiency.", emissions: 0.3, points: 5 },
        { taskIdentifier: 'G', id: "telecommute", name: "Work From Home", desc: "Telecommute for a day to skip your car commute.", emissions: 3.0, points: 20 },
        { taskIdentifier: 'H', id: "public_transit", name: "Transit Commute", desc: "Use public transport for your commute today.", emissions: 2.4, points: 15 },
        { taskIdentifier: 'I', id: "carpool", name: "Carpool Crew", desc: "Carpool with at least one other person for a trip.", emissions: 1.2, points: 10 },
        { taskIdentifier: 'J', id: "batch_errands", name: "Batch Errands", desc: "Combine errands into one efficient trip.", emissions: 0.8, points: 10 },
        { taskIdentifier: 'K', id: "reusable_bottle", name: "Refill & Go", desc: "Use a reusable bottle and skip a single-use plastic bottle.", emissions: 0.1, points: 5 },
        { taskIdentifier: 'L', id: "fix_leak", name: "Fix That Drip", desc: "Repair a leaky faucet or showerhead.", emissions: 0.2, points: 10 },
        { taskIdentifier: 'M', id: "unplug_idle", name: "Vampire Slayers", desc: "Unplug idle chargers and devices when not in use.", emissions: 0.05, points: 5 },
        { taskIdentifier: 'N', id: "pressure_cooker", name: "Fast Cook", desc: "Use a pressure cooker or microwave instead of an oven.", emissions: 0.4, points: 5 },
        { taskIdentifier: 'O', id: "replace_filter", name: "Fresh Filter", desc: "Replace/clean your HVAC or AC filter for better efficiency.", emissions: 0.2, points: 5 },
        { taskIdentifier: 'P', id: "lower_thermostat", name: "Cozy-Efficient", desc: "Lower your heating thermostat by 2°F for the day.", emissions: 0.6, points: 10 },
        { taskIdentifier: 'Q', id: "use_fan", name: "Breeze Before AC", desc: "Use a fan instead of AC for comfort where possible.", emissions: 0.2, points: 5 },
        { taskIdentifier: 'R', id: "plant_shade_tree", name: "Plant a Shade Tree", desc: "Plant a native shade tree to reduce future cooling needs.", emissions: 5.0, points: 25 },
        { taskIdentifier: 'S', id: "switch_led", name: "Bright Ideas", desc: "Replace two incandescent bulbs with LEDs.", emissions: 0.5, points: 10 },
        { taskIdentifier: 'T', id: "compost_kitchen", name: "Kitchen Compost", desc: "Start or add to a compost bin with today's food scraps.", emissions: 0.5, points: 15 },
        { taskIdentifier: 'U', id: "bring_bag", name: "Bag Hero", desc: "Bring a reusable bag and skip single-use bags.", emissions: 0.02, points: 5 }
    ].map(t => ({
        ...t,
        image: `/images/tasks/${t.id}.png`,
        defaultImage: '/images/defaultimage.png'
    }));

    // ============================================================================
    // UTILITY FUNCTIONS
    // ============================================================================
    function getPlantStage(level) {
        const stages = ['Seedling', 'Sprout', 'Sapling', 'Young Tree', 'Adult Tree'];
        return stages[Math.min(level - 1, stages.length - 1)];
    }

    function getRandomTasks(arr, count) {
        const shuffled = arr.slice().sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }
    //difficulty settings
    function applyDailyPenalty() {
        const today = new Date().toISOString().split('T')[0];
        const lastPenaltyDate = localStorage.getItem('LP');
    
        if (lastPenaltyDate === today) {
            return;
        }
    
        const difficulty = localStorage.getItem('difficulty') || 'normal';
    
        let penalty = 5;
        if (difficulty === 'hard') {
            penalty = 15;
        } else if (difficulty === 'expert') {
            penalty = 25;
        }
    
        currentPoints = Math.max(0, currentPoints - penalty);
        saveData('PS', String(currentPoints));
        localStorage.setItem('LP', today);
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
        const accept = document.createElement('button');
        accept.className = 'accept-task';
        accept.type = 'button';
        accept.textContent = 'Accept Task';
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

        const nameDiv = document.createElement('div');
        nameDiv.className = 'main-task-name';
        nameDiv.textContent = name + ' (' + points + ' pts)';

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
                // Get current completed tasks string
                let completedTasks = loadData('CT') || '';
                // Add new task identifier with comma separator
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

    //daily point loss
    applyDailyPenalty();

    const selectedTasks = getRandomTasks(allTasks, 10);
    selectedTasks.forEach(task => {
        objectList.appendChild(createTaskCard(task));
    });

    updateLevelProgressBar();
});
