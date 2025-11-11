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
        const allTasks = [
            { id: "plant_tree", name: "Plant a tree", points: 30 },
            { id: "water_plants", name: "Water indoor plants", points: 5 },
            { id: "recycle_paper", name: "Recycle paper", points: 5 },
            { id: "bring_bag", name: "Bring a reusable bag", points: 5 },
            { id: "turn_off_tap", name: "Turn off the tap while brushing", points: 5 },
            { id: "bike_short", name: "Bike for short trips", points: 10 },
            { id: "use_mug", name: "Use a reusable mug", points: 5 },
            { id: "compost_kitchen", name: "Compost kitchen scraps", points: 15 },
            { id: "switch_led", name: "Switch to LED bulbs", points: 10 },
            { id: "plant_garden", name: "Plant a garden", points: 25 },
            { id: "reduce_plastic", name: "Reduce plastic usage", points: 10 },
            { id: "donate_clothes", name: "Donate old clothes", points: 10 },
            { id: "use_bike", name: "Use a bike instead of a car", points: 15 },
            { id: "save_energy", name: "Save energy by unplugging devices", points: 5 },
            { id: "join_cleanup", name: "Join a community cleanup", points: 20 }
        ];


        // Pick 3 random tasks
        function getRandomTasks(arr, count) {
            const shuffled = arr.slice().sort(() => 0.5 - Math.random());
            return shuffled.slice(0, count);
        }

        const selectedTasks = getRandomTasks(allTasks, 5);

        // Populate the task list
        selectedTasks.forEach(task => {
            const li = document.createElement('li');
            li.className = 'object-select';
            li.dataset.id = task.id;
            li.dataset.name = task.name;
            li.dataset.points = task.points;
            li.textContent = `${task.name} (${task.points} pts)`;
            objectList.appendChild(li);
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