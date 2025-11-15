document.addEventListener('DOMContentLoaded', function() {
        const tasksList = document.getElementById('tasks');
        const completedBox = document.getElementById('completed-box');
        const progressBar = document.querySelector('.progress-bar');
        const progressContainer = document.querySelector('.progress-container');
        const objectList = document.getElementById('object-list');
        const currentPointsLabel = document.getElementById('current-points');
        const maxPointsLabel = document.getElementById('max-points');
        const progressPercentageLabel = document.getElementById('progress-percentage');
        function getPlantStage(level) {
            const stages = ['Seedling', 'Sprout', 'Sapling', 'Young Tree', 'Adult Tree'];
            return stages[Math.min(level - 1, stages.length - 1)];
        }

        // Move the points/percentage into a dedicated row so it fits under the bar
        function setupProgressLabel() {
            if (!progressContainer) return;

            const progressMeta = document.createElement('div');
            progressMeta.className = 'progress-meta';

            // Move the existing spans into the new container and add separators
            if (currentPointsLabel && maxPointsLabel && progressPercentageLabel) {
                progressMeta.appendChild(currentPointsLabel);
                progressMeta.appendChild(document.createTextNode(' / '));
                progressMeta.appendChild(maxPointsLabel);
                progressMeta.appendChild(document.createTextNode(' ('));
                progressMeta.appendChild(progressPercentageLabel);
                progressMeta.appendChild(document.createTextNode(')'));
            }

            // Insert after the bar
            progressContainer.appendChild(progressMeta);

            // Remove stray text nodes that were between spans
            Array.from(progressContainer.childNodes).forEach(n => {
                if (n.nodeType === Node.TEXT_NODE && n.textContent.trim()) {
                    progressContainer.removeChild(n);
                }
            });
        }

        let currentLevel = 1;
        let currentPoints = 0;
        let pointsNeeded = 50;

        // Task array
        // Inject styles needed for card grid and flip interactions
        (function injectObjectListStyles() {
            if (document.getElementById('object-list-card-styles')) return;
            const css = `
            
            `;
            const style = document.createElement('style');
            style.id = 'object-list-card-styles';
            style.textContent = css;
            document.head.appendChild(style);
        })();

        // Detailed task catalog
        const allTasks = [
            {
            id: "meatless_meal",
            name: "Meatless Monday",
            desc: "Swap one beef-based meal for a plant-based option today.",
            emissions: 3.0, // kg CO2e saved
            points: 10
            },
            {
            id: "cold_laundry",
            name: "Cold Wash Laundry",
            desc: "Wash a full load of laundry using cold water.",
            emissions: 0.5,
            points: 5
            },
            {
            id: "line_dry",
            name: "Line Dry",
            desc: "Air-dry a full load of laundry instead of using the dryer.",
            emissions: 0.9,
            points: 10
            },
            {
            id: "short_shower",
            name: "Speedy Shower",
            desc: "Cut your shower time by 5 minutes today.",
            emissions: 0.7,
            points: 5
            },
            {
            id: "bike_errand",
            name: "Bike That Errand",
            desc: "Bike or walk for a short errand (≈3 miles roundtrip).",
            emissions: 1.1,
            points: 15
            },
            {
            id: "inflate_tires",
            name: "Top Up Tires",
            desc: "Inflate car tires to recommended PSI to improve efficiency.",
            emissions: 0.3,
            points: 5
            },
            {
            id: "telecommute",
            name: "Work From Home",
            desc: "Telecommute for a day to skip your car commute.",
            emissions: 3.0,
            points: 20
            },
            {
            id: "public_transit",
            name: "Transit Commute",
            desc: "Use public transport for your commute today.",
            emissions: 2.4,
            points: 15
            },
            {
            id: "carpool",
            name: "Carpool Crew",
            desc: "Carpool with at least one other person for a trip.",
            emissions: 1.2,
            points: 10
            },
            {
            id: "batch_errands",
            name: "Batch Errands",
            desc: "Combine errands into one efficient trip.",
            emissions: 0.8,
            points: 10
            },
            {
            id: "reusable_bottle",
            name: "Refill & Go",
            desc: "Use a reusable bottle and skip a single-use plastic bottle.",
            emissions: 0.1,
            points: 5
            },
            {
            id: "fix_leak",
            name: "Fix That Drip",
            desc: "Repair a leaky faucet or showerhead.",
            emissions: 0.2,
            points: 10
            },
            {
            id: "unplug_idle",
            name: "Vampire Slayers",
            desc: "Unplug idle chargers and devices when not in use.",
            emissions: 0.05,
            points: 5
            },
            {
            id: "pressure_cooker",
            name: "Fast Cook",
            desc: "Use a pressure cooker or microwave instead of an oven.",
            emissions: 0.4,
            points: 5
            },
            {
            id: "replace_filter",
            name: "Fresh Filter",
            desc: "Replace/clean your HVAC or AC filter for better efficiency.",
            emissions: 0.2,
            points: 5
            },
            {
            id: "lower_thermostat",
            name: "Cozy-Efficient",
            desc: "Lower your heating thermostat by 2°F for the day.",
            emissions: 0.6,
            points: 10
            },
            {
            id: "use_fan",
            name: "Breeze Before AC",
            desc: "Use a fan instead of AC for comfort where possible.",
            emissions: 0.2,
            points: 5
            },
            {
            id: "plant_shade_tree",
            name: "Plant a Shade Tree",
            desc: "Plant a native shade tree to reduce future cooling needs.",
            emissions: 5.0,
            points: 25
            },
            {
            id: "switch_led",
            name: "Bright Ideas",
            desc: "Replace two incandescent bulbs with LEDs.",
            emissions: 0.5,
            points: 10
            },
            {
            id: "compost_kitchen",
            name: "Kitchen Compost",
            desc: "Start or add to a compost bin with today's food scraps.",
            emissions: 0.5,
            points: 15
            },
            {
            id: "bring_bag",
            name: "Bag Hero",
            desc: "Bring a reusable bag and skip single-use bags.",
            emissions: 0.02,
            points: 5
            }
        ].map(t => ({
            ...t,
            image: `/images/tasks/${t.id}.png`,
            defaultImage: '/images/defaultimage.png'
        }));

        // Pick 10 random tasks
        function getRandomTasks(arr, count) {
            const shuffled = arr.slice().sort(() => 0.5 - Math.random());
            return shuffled.slice(0, count);
        }

        const selectedTasks = getRandomTasks(allTasks, 10);

        // Switch UL into "cards" mode
        objectList.classList.add('cards-mode');

        function createTaskCard(task) {
            const li = document.createElement('li');
            li.className = 'object-card';
            li.dataset.id = task.id;
            li.dataset.name = task.name;
            li.dataset.points = String(task.points);

            const inner = document.createElement('div');
            inner.className = 'card-inner';

            // Front
            const front = document.createElement('div');
            front.className = 'card-face card-front';
            const img = document.createElement('img');
            img.src = task.image;
            img.alt = task.name;
            img.loading = 'lazy';
            img.onerror = () => { img.style.visibility = 'hidden'; };
            const overlay = document.createElement('div');
            overlay.className = 'card-overlay';
            overlay.textContent = task.name;
            front.appendChild(img);
            front.appendChild(overlay);

            // Back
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

        // Populate cards
        selectedTasks.forEach(task => {
            objectList.appendChild(createTaskCard(task));
        });

        // Card interactions (flip and accept)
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
            // Click toggles flip unless it's on the accept button (handled above)
            cardShell.classList.toggle('flipped');
            }
        });

        function updateLevelProgressBar() {
            const percentage = (currentPoints / pointsNeeded) * 100;
            progressBar.style.width = Math.min(percentage, 100) + '%';
            currentPointsLabel.textContent = currentPoints;
            maxPointsLabel.textContent = pointsNeeded;
            progressPercentageLabel.textContent = Math.round(percentage) + '%';

            if (currentPoints >= pointsNeeded) {
                currentLevel++;
                currentPoints = currentPoints - pointsNeeded;
                pointsNeeded = pointsNeeded * 2;
                alert('Level Up! You are now level ' + currentLevel + '! Next level requires ' + pointsNeeded + ' points.');
                let newPercentage = (currentPoints / pointsNeeded) * 100;
                progressBar.style.width = Math.min(newPercentage, 100) + '%';
                progressPercentageLabel.textContent = Math.round(newPercentage) + '%';
                currentPointsLabel.textContent = currentPoints;
                maxPointsLabel.textContent = pointsNeeded;
                document.getElementById('current-level').textContent = currentLevel;
                document.getElementById('plant-stage').textContent = getPlantStage(currentLevel);
                updateLevelProgressBar();
            }
        }

        function createTaskItem(name, id, points) {
            const li = document.createElement('li');
            li.className = 'main-task-row';
            li.dataset.id = id;
            li.dataset.points = points;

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
                li.remove();
                const completedLi = document.createElement('li');
                completedLi.textContent = name + ' (+' + points + ' pts)';
                completedBox.insertBefore(completedLi, completedBox.firstChild);

                currentPoints += parseInt(points);
                updateLevelProgressBar();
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

        // Event delegation for dynamically created buttons
        objectList.addEventListener('click', function(e) {
            if (e.target.classList.contains('object-select')) {
                const button = e.target;
                const name = button.getAttribute('data-name');
                const id = button.getAttribute('data-id');
                const points = button.getAttribute('data-points');
                const confirmed = confirm('Add "' + name + '" to tasks?');
                if (!confirmed) return;

                const exists = Array.from(tasksList.children).some(li => li.dataset.id === id);
                if (!exists) {
                    const newTask = createTaskItem(name, id, points);
                    tasksList.appendChild(newTask);
                }
                button.remove();
            }
        });

        setupProgressLabel();
        updateLevelProgressBar();
    });