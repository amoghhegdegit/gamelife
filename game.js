// BitLife Clone - Game Logic
class GameLifeGame {
    constructor() {
        this.character = null;
        this.currentAge = 0;
        this.gameState = 'menu';
        this.lifeEvents = [];
        this.relationships = [];
        this.education = null;
        this.career = null;
        this.assets = [];
        this.achievements = this.initializeAchievements();
        this.notifications = [];
        this.lastStatValues = {};
        this.gameStats = {
            yearsPlayed: 0,
            totalMoney: 0,
            relationshipsHad: 0,
            jobsHeld: 0,
            crimesCommitted: 0
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.showScreen('loading-screen');
        
        // Simulate loading
        setTimeout(() => {
            this.showScreen('main-menu');
        }, 2000);
    }

    setupEventListeners() {
        // Main Menu
        document.getElementById('new-life-btn').addEventListener('click', () => {
            this.startCharacterCreation();
        });
        
        document.getElementById('continue-btn').addEventListener('click', () => {
            this.loadGame();
        });
        
        // Character Creation
        document.getElementById('randomize-btn').addEventListener('click', () => {
            this.randomizeCharacter();
        });
        
        document.getElementById('start-life-btn').addEventListener('click', () => {
            this.startGame();
        });
        
        // Game Actions
        document.getElementById('age-up-btn').addEventListener('click', () => {
            this.ageUp();
        });
        
        document.getElementById('activities-btn').addEventListener('click', () => {
            this.showActivities();
        });
        
        document.getElementById('relationships-btn').addEventListener('click', () => {
            this.showRelationships();
        });
        
        document.getElementById('education-btn').addEventListener('click', () => {
            this.showEducation();
        });
        
        document.getElementById('career-btn').addEventListener('click', () => {
            this.showCareer();
        });
        
        document.getElementById('assets-btn').addEventListener('click', () => {
            this.showAssets();
        });
        
        document.getElementById('health-btn').addEventListener('click', () => {
            this.showHealthMenu();
        });
        
        document.getElementById('pets-btn').addEventListener('click', () => {
            this.showPetsMenu();
        });
        
        document.getElementById('social-btn').addEventListener('click', () => {
            this.showSocialMenu();
        });
        
        // Business button uses onclick attribute in HTML, no event listener needed
        
        // Bottom Menu
        document.getElementById('save-btn').addEventListener('click', () => {
            this.saveGame();
        });
        
        document.getElementById('load-btn').addEventListener('click', () => {
            this.loadGame();
        });
        
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.restartGame();
        });
        
        document.getElementById('main-menu-btn').addEventListener('click', () => {
            this.showScreen('main-menu');
        });
        
        // Modal
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });
        
        document.getElementById('modal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('modal')) {
                this.closeModal();
            }
        });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    startCharacterCreation() {
        this.showScreen('character-creation');
        this.randomizeCharacter();
    }

    randomizeCharacter() {
        const names = {
            male: ['James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Christopher'],
            female: ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen']
        };
        
        const gender = Math.random() > 0.5 ? 'male' : 'female';
        const name = names[gender][Math.floor(Math.random() * names[gender].length)];
        
        document.getElementById('character-name').value = name;
        document.getElementById('character-gender').value = gender;
        
        const stats = {
            health: Math.floor(Math.random() * 21) + 80, // 80-100
            happiness: Math.floor(Math.random() * 21) + 80, // 80-100
            intelligence: Math.floor(Math.random() * 81) + 20, // 20-100
            looks: Math.floor(Math.random() * 81) + 20 // 20-100
        };
        
        this.updatePreviewStats(stats);
        this.previewStats = stats;
    }

    updatePreviewStats(stats) {
        Object.keys(stats).forEach(stat => {
            const fillElement = document.getElementById(`${stat}-preview`);
            const valueElement = document.getElementById(`${stat}-value`);
            
            fillElement.style.width = `${stats[stat]}%`;
            valueElement.textContent = `${stats[stat]}%`;
            
            // Apply color classes based on stat values
            fillElement.className = 'stat-fill';
            if (stat === 'health') {
                if (stats[stat] < 30) fillElement.classList.add('health-critical');
                else if (stats[stat] < 60) fillElement.classList.add('health-low');
                else fillElement.classList.add('health-good');
            }
        });
    }

    startGame() {
        const name = document.getElementById('character-name').value || 'Baby';
        const gender = document.getElementById('character-gender').value;
        const country = document.getElementById('character-country').value;
        
        this.character = {
            name: name,
            gender: gender,
            country: country,
            age: 0,
            money: 0,
            stats: this.previewStats,
            parents: this.generateParents(),
            birthYear: new Date().getFullYear(),
            spouse: null,
            children: [],
            pets: [],
            achievements: [],
            criminalRecord: [],
            healthConditions: [],
            socialMedia: {
                followers: 0,
                fame: 0,
                posts: 0
            },
            businesses: [],
            sports: {
                fitness: 50,
                activities: [],
                achievements: [],
                competitions: 0
            },
            music: {
                instruments: [],
                performances: 0,
                albums: [],
                fanbase: 0,
                musicSkill: 0
            },
            healthConditions: [],
            fame: 0,
            karma: 0
        };
        
        this.currentAge = 0;
        this.lifeEvents = [];
        this.relationships = [this.character.parents.mother, this.character.parents.father];
        this.education = null;
        this.career = null;
        this.assets = [];
        
        this.showScreen('game-screen');
        this.updateGameDisplay();
        this.generateLifeEvent();
    }

    generateParents() {
        const motherNames = ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan'];
        const fatherNames = ['James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard'];
        
        return {
            mother: {
                name: motherNames[Math.floor(Math.random() * motherNames.length)],
                relationship: 'Mother',
                age: Math.floor(Math.random() * 15) + 25,
                relationshipLevel: Math.floor(Math.random() * 31) + 70
            },
            father: {
                name: fatherNames[Math.floor(Math.random() * fatherNames.length)],
                relationship: 'Father',
                age: Math.floor(Math.random() * 15) + 25,
                relationshipLevel: Math.floor(Math.random() * 31) + 70
            }
        };
    }

    updateGameDisplay() {
        // Update character info
        document.getElementById('game-character-name').textContent = this.character.name;
        document.getElementById('game-character-age').textContent = `Age: ${this.character.age}`;
        document.getElementById('game-character-money').textContent = `Money: $${this.character.money.toLocaleString()}`;
        
        // Update avatar based on age
        const avatar = this.getAvatarForAge(this.character.age);
        document.getElementById('game-avatar').textContent = avatar;
        
        // Update stats
        Object.keys(this.character.stats).forEach(stat => {
            const fillElement = document.getElementById(`game-${stat}`);
            const valueElement = document.getElementById(`game-${stat}-value`);
            
            fillElement.style.width = `${this.character.stats[stat]}%`;
            valueElement.textContent = `${this.character.stats[stat]}%`;
            
            // Apply color classes
            fillElement.className = 'stat-fill';
            if (stat === 'health') {
                if (this.character.stats[stat] < 30) fillElement.classList.add('health-critical');
                else if (this.character.stats[stat] < 60) fillElement.classList.add('health-low');
                else fillElement.classList.add('health-good');
            } else if (stat === 'happiness') {
                if (this.character.stats[stat] < 40) fillElement.classList.add('happiness-sad');
                else if (this.character.stats[stat] < 70) fillElement.classList.add('happiness-neutral');
                else fillElement.classList.add('happiness-happy');
            }
        });
    }

    getAvatarForAge(age) {
        if (age < 2) return '👶';
        if (age < 13) return this.character.gender === 'male' ? '👦' : '👧';
        if (age < 20) return this.character.gender === 'male' ? '🧒' : '👧';
        if (age < 65) return this.character.gender === 'male' ? '👨' : '👩';
        return this.character.gender === 'male' ? '👴' : '👵';
    }

    ageUp() {
        this.character.age++;
        this.gameStats.yearsPlayed++;
        
        // Store old stat values for animation
        const oldStats = {
            health: this.character.stats.health,
            happiness: this.character.stats.happiness,
            intelligence: this.character.stats.intelligence,
            looks: this.character.stats.looks
        };
        
        // Natural stat changes with age
        if (this.character.age > 30) {
            this.character.stats.health = Math.max(0, this.character.stats.health - Math.floor(Math.random() * 3));
        }
        
        if (this.character.age > 50) {
            this.character.stats.health = Math.max(0, this.character.stats.health - Math.floor(Math.random() * 5));
            this.character.stats.looks = Math.max(0, this.character.stats.looks - Math.floor(Math.random() * 3));
        }
        
        // Spouse and children aging
        if (this.character.spouse) {
            this.character.spouse.age++;
        }
        
        this.character.children.forEach(child => {
            child.age++;
        });
        
        // Pet aging
        this.character.pets.forEach(pet => {
            pet.age++;
            if (pet.age > pet.lifespan) {
                this.showNotification(`Your ${pet.type} ${pet.name} has passed away. 😢`, 'warning');
            }
        });
        
        // Remove deceased pets
        this.character.pets = this.character.pets.filter(pet => pet.age <= pet.lifespan);
        
        // Random health events
        if (Math.random() < 0.05 && this.character.age > 20) { // 5% chance
            this.generateHealthEvent();
        }

        // Handle inheritance events
        if (Math.random() < 0.02 && this.character.age > 25) {
            this.handleInheritance();
        }
        
        // Health condition effects
        this.character.healthConditions.forEach(condition => {
            if (condition.effects) {
                Object.keys(condition.effects).forEach(stat => {
                    if (stat === 'health') {
                        this.character.stats.health = Math.max(0, this.character.stats.health + condition.effects[stat]);
                    }
                });
            }
        });
        
        // Add salary to money
        if (this.career) {
            this.character.money += this.career.salary;
            this.gameStats.totalMoney += this.career.salary;
        }
        
        // Generate business revenue
        if (this.character.businesses && this.character.businesses.length > 0) {
            this.character.businesses.forEach(business => {
                const revenue = Math.floor(business.monthlyRevenue * (0.8 + Math.random() * 0.4));
                this.character.money += revenue;
                business.totalRevenue += revenue;
            });
        }
        
        // Random events
        if (Math.random() < 0.7) {
            this.generateLifeEvent();
        } else {
            this.generateSimpleEvent();
        }
        
        // Check achievements
        this.checkAchievements();
        
        // Check for death
        if (this.character.stats.health <= 0 || this.character.age >= 120) {
            this.gameOver();
            return;
        }
        
        // Animate stat changes
        setTimeout(() => {
            this.trackStatChanges();
        }, 100);
        
        this.updateGameDisplay();
    }

    generateLifeEvent() {
        const events = this.getEventsForAge(this.character.age);
        const event = events[Math.floor(Math.random() * events.length)];
        
        document.getElementById('event-text').textContent = event.text;
        
        const choicesContainer = document.getElementById('event-choices');
        choicesContainer.innerHTML = '';
        
        event.choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;
            button.addEventListener('click', () => {
                this.handleChoice(choice);
            });
            choicesContainer.appendChild(button);
        });
    }

    generateSimpleEvent() {
        const simpleEvents = [
            "You had a peaceful year.",
            "You enjoyed spending time with family.",
            "You focused on your health and fitness.",
            "You read some interesting books.",
            "You made some new friends.",
            "You had a good year overall."
        ];
        
        const event = simpleEvents[Math.floor(Math.random() * simpleEvents.length)];
        document.getElementById('event-text').textContent = event;
        document.getElementById('event-choices').innerHTML = '';
    }

    getEventsForAge(age) {
        if (age < 6) {
            return [
                {
                    text: "You're learning to walk! How do you want to approach this milestone?",
                    choices: [
                        { text: "Take it slow and steady", effects: { health: 5, happiness: 5 } },
                        { text: "Be adventurous and bold", effects: { health: -5, happiness: 10, intelligence: 5 } }
                    ]
                },
                {
                    text: "Your parents are teaching you to speak. How do you respond?",
                    choices: [
                        { text: "Listen carefully and repeat", effects: { intelligence: 10, happiness: 5 } },
                        { text: "Make up your own words", effects: { happiness: 10, intelligence: 5 } }
                    ]
                }
            ];
        } else if (age < 13) {
            return [
                {
                    text: "You're starting elementary school. How do you want to approach your studies?",
                    choices: [
                        { text: "Study hard and get good grades", effects: { intelligence: 15, happiness: -5 } },
                        { text: "Focus on making friends", effects: { happiness: 15, intelligence: -5 } },
                        { text: "Balance both studies and social life", effects: { intelligence: 8, happiness: 8 } }
                    ]
                },
                {
                    text: "A bully is picking on you at school. What do you do?",
                    choices: [
                        { text: "Tell a teacher", effects: { happiness: 5, intelligence: 5 } },
                        { text: "Stand up to them", effects: { happiness: 10, health: -10 } },
                        { text: "Ignore them", effects: { happiness: -5, health: 5 } }
                    ]
                }
            ];
        } else if (age < 18) {
            return [
                {
                    text: "You're in high school now. What's your priority?",
                    choices: [
                        { text: "Focus on academics", effects: { intelligence: 20, happiness: -5 } },
                        { text: "Join sports teams", effects: { health: 15, happiness: 10, looks: 5 } },
                        { text: "Be social and party", effects: { happiness: 15, health: -5, intelligence: -5 } }
                    ]
                },
                {
                    text: "You have a crush on someone. What do you do?",
                    choices: [
                        { text: "Ask them out confidently", effects: { happiness: 15, looks: 5 } },
                        { text: "Write them a letter", effects: { happiness: 10, intelligence: 5 } },
                        { text: "Admire from afar", effects: { happiness: -5, intelligence: 5 } }
                    ]
                }
            ];
        } else {
            return [
                {
                    text: "You're an adult now. What's your next step?",
                    choices: [
                        { text: "Go to college", effects: { intelligence: 25, money: -10000 } },
                        { text: "Start working immediately", effects: { money: 5000, happiness: 5 } },
                        { text: "Take a gap year to travel", effects: { happiness: 20, money: -5000, intelligence: 10 } }
                    ]
                },
                {
                    text: "You meet someone special. How do you approach the relationship?",
                    choices: [
                        { text: "Take it slow and get to know them", effects: { happiness: 15, intelligence: 5 } },
                        { text: "Dive in headfirst", effects: { happiness: 20, health: -5 } },
                        { text: "Keep it casual", effects: { happiness: 10, looks: 5 } }
                    ]
                }
            ];
        }
    }

    handleChoice(choice) {
        // Apply effects
        Object.keys(choice.effects).forEach(stat => {
            if (stat === 'money') {
                this.character.money += choice.effects[stat];
                this.character.money = Math.max(0, this.character.money);
            } else {
                this.character.stats[stat] += choice.effects[stat];
                this.character.stats[stat] = Math.max(0, Math.min(100, this.character.stats[stat]));
            }
        });
        
        // Clear choices
        document.getElementById('event-choices').innerHTML = '';
        
        // Update display
        this.updateGameDisplay();
        
        // Add to life events
        this.lifeEvents.push({
            age: this.character.age,
            event: document.getElementById('event-text').textContent,
            choice: choice.text
        });
    }

    showActivities() {
        const activities = [
            { name: "Go to the gym", effects: { health: 10, happiness: 5 }, cost: 50 },
            { name: "Read a book", effects: { intelligence: 10, happiness: 5 }, cost: 20 },
            { name: "Go shopping", effects: { happiness: 10, looks: 5 }, cost: 100 },
            { name: "Meditate", effects: { happiness: 15, health: 5 }, cost: 0 },
            { name: "Party with friends", effects: { happiness: 20, health: -5 }, cost: 80 },
            { name: "Take a vacation", effects: { happiness: 25, health: 10 }, cost: 1000 }
        ];
        
        let modalContent = '<h3>Activities</h3>';
        activities.forEach(activity => {
            modalContent += `
                <div class="activity-item" style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                    <h4>${activity.name}</h4>
                    <p>Cost: $${activity.cost}</p>
                    <button onclick="game.doActivity(${JSON.stringify(activity).replace(/"/g, '&quot;')})" 
                            style="padding: 5px 10px; background: #667eea; color: white; border: none; border-radius: 3px; cursor: pointer;">
                        Do Activity
                    </button>
                </div>`;
        });
        
        this.showModal(modalContent);
    }

    doActivity(activity) {
        if (this.character.money >= activity.cost) {
            this.character.money -= activity.cost;
            
            Object.keys(activity.effects).forEach(stat => {
                this.character.stats[stat] += activity.effects[stat];
                this.character.stats[stat] = Math.max(0, Math.min(100, this.character.stats[stat]));
            });
            
            this.updateGameDisplay();
            this.closeModal();
            
            document.getElementById('event-text').textContent = `You ${activity.name.toLowerCase()}. It was a good experience!`;
        } else {
            alert('You don\'t have enough money for this activity!');
        }
    }

    showRelationships() {
        let modalContent = '<h3>💕 Relationships</h3>';
        
        if (this.character.spouse) {
            modalContent += `<p><strong>Spouse:</strong> ${this.character.spouse.name} (Age ${this.character.spouse.age})</p>`;
        }
        
        if (this.character.children.length > 0) {
            modalContent += '<p><strong>Children:</strong></p><ul>';
            this.character.children.forEach(child => {
                modalContent += `<li>${child.name} (Age ${child.age})</li>`;
            });
            modalContent += '</ul>';
        }
        
        if (this.relationships.length > 0) {
            modalContent += '<p><strong>Dating:</strong></p><ul>';
            this.relationships.forEach(rel => {
                modalContent += `<li>${rel.name} (Age ${rel.age}) - ${rel.relationshipLevel}% compatibility</li>`;
            });
            modalContent += '</ul>';
        }
        
        if (!this.character.spouse && this.relationships.length === 0 && this.character.children.length === 0) {
            modalContent += '<p>You are currently single with no children.</p>';
            if (this.character.age >= 16) {
                modalContent += '<button onclick="game.findDate()" style="margin: 5px; padding: 10px; background: #e91e63; color: white; border: none; border-radius: 5px; cursor: pointer;">Find a Date</button>';
            }
        }
        
        this.relationships.forEach(person => {
            modalContent += `
                <div class="relationship-item" style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                    <h4>${person.name} (${person.relationship})</h4>
                    <p>Relationship Level: ${person.relationshipLevel}%</p>
                    <button onclick="game.interactWithPerson('${person.name}')" 
                            style="padding: 5px 10px; background: #667eea; color: white; border: none; border-radius: 3px; cursor: pointer; margin: 2px;">
                        Spend Time
                    </button>
                    <button onclick="game.giftToPerson('${person.name}')" 
                            style="padding: 5px 10px; background: #f5576c; color: white; border: none; border-radius: 3px; cursor: pointer; margin: 2px;">
                        Give Gift
                    </button>
                </div>`;
        });
        
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';
        
        this.showModal(modalContent);
    }

    interactWithPerson(name) {
        const person = this.relationships.find(p => p.name === name);
        if (person) {
            person.relationshipLevel = Math.min(100, person.relationshipLevel + Math.floor(Math.random() * 10) + 5);
            this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 5);
            this.updateGameDisplay();
            this.closeModal();
            
            document.getElementById('event-text').textContent = `You spent quality time with ${name}. Your relationship improved!`;
        }
    }

    giftToPerson(name) {
        const giftCost = 100;
        if (this.character.money >= giftCost) {
            const person = this.relationships.find(p => p.name === name);
            if (person) {
                this.character.money -= giftCost;
                person.relationshipLevel = Math.min(100, person.relationshipLevel + Math.floor(Math.random() * 15) + 10);
                this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 10);
                this.updateGameDisplay();
                this.closeModal();
                
                document.getElementById('event-text').textContent = `You gave a gift to ${name}. They loved it!`;
            }
        } else {
            alert('You don\'t have enough money for a gift!');
        }
    }

    showEducation() {
        let modalContent = '<h3>Education</h3>';
        
        if (this.character.age < 6) {
            modalContent += '<p>You\'re too young for formal education.</p>';
        } else if (this.character.age < 18) {
            modalContent += '<p>You\'re currently in school. Focus on your studies!</p>';
        } else {
            modalContent += `
                <div class="education-options">
                    <div style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                        <h4>Community College</h4>
                        <p>Cost: $5,000 per year</p>
                        <p>Duration: 2 years</p>
                        <button onclick="game.enrollInEducation('community')" 
                                style="padding: 5px 10px; background: #667eea; color: white; border: none; border-radius: 3px; cursor: pointer;">
                            Enroll
                        </button>
                    </div>
                    <div style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                        <h4>University</h4>
                        <p>Cost: $15,000 per year</p>
                        <p>Duration: 4 years</p>
                        <button onclick="game.enrollInEducation('university')" 
                                style="padding: 5px 10px; background: #667eea; color: white; border: none; border-radius: 3px; cursor: pointer;">
                            Enroll
                        </button>
                    </div>
                </div>`;
        }
        
        this.showModal(modalContent);
    }

    enrollInEducation(type) {
        const educationTypes = {
            community: { cost: 5000, duration: 2, intelligenceBoost: 20 },
            university: { cost: 15000, duration: 4, intelligenceBoost: 40 }
        };
        
        const education = educationTypes[type];
        const totalCost = education.cost * education.duration;
        
        if (this.character.money >= totalCost) {
            this.character.money -= totalCost;
            this.character.stats.intelligence = Math.min(100, this.character.stats.intelligence + education.intelligenceBoost);
            this.education = type;
            
            this.updateGameDisplay();
            this.closeModal();
            
            document.getElementById('event-text').textContent = `You enrolled in ${type === 'community' ? 'community college' : 'university'}. Your intelligence increased!`;
        } else {
            alert('You don\'t have enough money for this education!');
        }
    }

    showCareer() {
        let modalContent = '<h3>Career</h3>';
        
        if (this.character.age < 16) {
            modalContent += '<p>You\'re too young to work.</p>';
        } else {
            const jobs = [
                { name: "Fast Food Worker", salary: 20000, requirements: { intelligence: 20 } },
                { name: "Retail Associate", salary: 25000, requirements: { intelligence: 30, looks: 40 } },
                { name: "Office Assistant", salary: 35000, requirements: { intelligence: 50 } },
                { name: "Teacher", salary: 45000, requirements: { intelligence: 70 } },
                { name: "Engineer", salary: 75000, requirements: { intelligence: 80 } },
                { name: "Doctor", salary: 120000, requirements: { intelligence: 90 } },
                { name: "CEO", salary: 200000, requirements: { intelligence: 85, looks: 70 } }
            ];
            
            jobs.forEach(job => {
                const canApply = Object.keys(job.requirements).every(req => 
                    this.character.stats[req] >= job.requirements[req]
                );
                
                modalContent += `
                    <div class="job-item" style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px; ${!canApply ? 'opacity: 0.5;' : ''}">
                        <h4>${job.name}</h4>
                        <p>Salary: $${job.salary.toLocaleString()} per year</p>
                        <p>Requirements: ${Object.keys(job.requirements).map(req => `${req}: ${job.requirements[req]}%`).join(', ')}</p>
                        ${canApply ? 
                            `<button onclick="game.applyForJob('${job.name}', ${job.salary})" 
                                    style="padding: 5px 10px; background: #667eea; color: white; border: none; border-radius: 3px; cursor: pointer;">
                                Apply
                            </button>` : 
                            '<p style="color: red;">Requirements not met</p>'
                        }
                    </div>`;
            });
        }
        
        this.showModal(modalContent);
    }

    applyForJob(jobName, salary) {
        this.career = { name: jobName, salary: salary };
        this.character.money += salary;
        
        this.updateGameDisplay();
        this.closeModal();
        
        document.getElementById('event-text').textContent = `Congratulations! You got the job as a ${jobName}. You earned $${salary.toLocaleString()} this year!`;
    }

    showAssets() {
        let modalContent = '<h3>Assets</h3>';
        
        const assets = [
            { name: "Bicycle", cost: 500, happiness: 5 },
            { name: "Car", cost: 20000, happiness: 15, looks: 10 },
            { name: "House", cost: 200000, happiness: 30, health: 10 },
            { name: "Yacht", cost: 1000000, happiness: 50, looks: 20 }
        ];
        
        assets.forEach(asset => {
            const owned = this.assets.some(a => a.name === asset.name);
            
            modalContent += `
                <div class="asset-item" style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px; ${owned ? 'background: #e8f5e8;' : ''}">
                    <h4>${asset.name} ${owned ? '(Owned)' : ''}</h4>
                    <p>Cost: $${asset.cost.toLocaleString()}</p>
                    <p>Benefits: Happiness +${asset.happiness}${asset.looks ? `, Looks +${asset.looks}` : ''}${asset.health ? `, Health +${asset.health}` : ''}</p>
                    ${!owned ? 
                        `<button onclick="game.buyAsset(${JSON.stringify(asset).replace(/"/g, '&quot;')})" 
                                style="padding: 5px 10px; background: #667eea; color: white; border: none; border-radius: 3px; cursor: pointer;">
                            Buy
                        </button>` : 
                        '<p style="color: green;">Already owned</p>'
                    }
                </div>`;
        });
        
        this.showModal(modalContent);
    }

    buyAsset(asset) {
        if (this.character.money >= asset.cost) {
            this.character.money -= asset.cost;
            this.assets.push(asset);
            
            // Apply benefits
            this.character.stats.happiness = Math.min(100, this.character.stats.happiness + asset.happiness);
            if (asset.looks) {
                this.character.stats.looks = Math.min(100, this.character.stats.looks + asset.looks);
            }
            if (asset.health) {
                this.character.stats.health = Math.min(100, this.character.stats.health + asset.health);
            }
            
            this.updateGameDisplay();
            this.closeModal();
            
            document.getElementById('event-text').textContent = `You bought a ${asset.name}! Your stats improved.`;
        } else {
            alert('You don\'t have enough money for this asset!');
        }
    }

    showModal(content) {
        document.getElementById('modal-body').innerHTML = content;
        document.getElementById('modal').classList.add('active');
    }

    closeModal() {
        document.getElementById('modal').classList.remove('active');
    }

    gameOver() {
        const finalAge = this.character.age;
        const finalMoney = this.character.money;
        
        let gameOverMessage = `Game Over!\n\n`;
        gameOverMessage += `${this.character.name} lived to be ${finalAge} years old.\n`;
        gameOverMessage += `Final net worth: $${finalMoney.toLocaleString()}\n`;
        gameOverMessage += `Education: ${this.education || 'None'}\n`;
        gameOverMessage += `Career: ${this.career ? this.career.name : 'None'}\n`;
        gameOverMessage += `Assets owned: ${this.assets.length}\n\n`;
        gameOverMessage += `Thank you for playing!`;
        
        alert(gameOverMessage);
        this.showScreen('main-menu');
    }

    saveGame() {
        const gameData = {
            character: this.character,
            currentAge: this.currentAge,
            lifeEvents: this.lifeEvents,
            relationships: this.relationships,
            education: this.education,
            career: this.career,
            assets: this.assets,
            timestamp: new Date().toISOString()
        };
        
        localStorage.setItem('bitlife-save', JSON.stringify(gameData));
        alert('Game saved successfully!');
    }

    loadGame() {
        const savedData = localStorage.getItem('bitlife-save');
        
        if (savedData) {
            const gameData = JSON.parse(savedData);
            
            this.character = gameData.character;
            this.currentAge = gameData.currentAge;
            this.lifeEvents = gameData.lifeEvents || [];
            this.relationships = gameData.relationships || [];
            this.education = gameData.education;
            this.career = gameData.career;
            this.assets = gameData.assets || [];
            
            this.showScreen('game-screen');
            this.updateGameDisplay();
            
            document.getElementById('event-text').textContent = 'Welcome back! Your game has been loaded.';
            document.getElementById('event-choices').innerHTML = '';
            
            alert('Game loaded successfully!');
        } else {
            alert('No saved game found!');
        }
    }

    restartGame() {
        if (confirm('Are you sure you want to restart? All progress will be lost.')) {
            this.character = null;
            this.currentAge = 0;
            this.lifeEvents = [];
            this.relationships = [];
            this.education = null;
            this.career = null;
            this.assets = [];
            
            this.showScreen('main-menu');
        }
    }

    initializeAchievements() {
        return {
            'first_job': { name: 'First Job', description: 'Get your first job', unlocked: false, icon: '💼' },
            'millionaire': { name: 'Millionaire', description: 'Accumulate $1,000,000', unlocked: false, icon: '💰' },
            'centenarian': { name: 'Centenarian', description: 'Live to 100 years old', unlocked: false, icon: '🎂' },
            'married': { name: 'Married Life', description: 'Get married', unlocked: false, icon: '💍' },
            'parent': { name: 'Parent', description: 'Have your first child', unlocked: false, icon: '👶' },
            'graduate': { name: 'Graduate', description: 'Graduate from university', unlocked: false, icon: '🎓' },
            'criminal': { name: 'Life of Crime', description: 'Commit your first crime', unlocked: false, icon: '🚔' },
            'healthy': { name: 'Health Nut', description: 'Maintain 90+ health for 10 years', unlocked: false, icon: '💪' },
            'genius': { name: 'Genius', description: 'Reach 100 intelligence', unlocked: false, icon: '🧠' },
            'beautiful': { name: 'Beautiful', description: 'Reach 100 looks', unlocked: false, icon: '✨' }
        };
    }

    showNotification(message, type = 'info') {
        const container = document.getElementById('notification-container');
        if (!container) return;
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `<p>${message}</p>`;
        
        container.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    checkAchievements() {
        const char = this.character;
        
        // Check various achievements
        if (!this.achievements.first_job.unlocked && this.career && this.career.name !== 'Unemployed') {
            this.unlockAchievement('first_job');
        }
        
        if (!this.achievements.millionaire.unlocked && char.money >= 1000000) {
            this.unlockAchievement('millionaire');
        }
        
        if (!this.achievements.centenarian.unlocked && char.age >= 100) {
            this.unlockAchievement('centenarian');
        }
        
        if (!this.achievements.married.unlocked && char.spouse) {
            this.unlockAchievement('married');
        }
        
        if (!this.achievements.parent.unlocked && char.children.length > 0) {
            this.unlockAchievement('parent');
        }
        
        if (!this.achievements.graduate.unlocked && this.education === 'university') {
            this.unlockAchievement('graduate');
        }
        
        if (!this.achievements.criminal.unlocked && char.criminalRecord.length > 0) {
            this.unlockAchievement('criminal');
        }
        
        if (!this.achievements.genius.unlocked && char.stats.intelligence >= 100) {
            this.unlockAchievement('genius');
        }
        
        if (!this.achievements.beautiful.unlocked && char.stats.looks >= 100) {
            this.unlockAchievement('beautiful');
        }
    }

    unlockAchievement(achievementId) {
        const achievement = this.achievements[achievementId];
        if (achievement && !achievement.unlocked) {
            achievement.unlocked = true;
            this.character.achievements.push(achievementId);
            this.showNotification(`Achievement Unlocked: ${achievement.name}!`, 'success');
        }
    }

    trackStatChanges() {
        const currentStats = {
            health: this.character.stats.health,
            happiness: this.character.stats.happiness,
            intelligence: this.character.stats.intelligence,
            looks: this.character.stats.looks
        };
        
        Object.keys(currentStats).forEach(stat => {
            if (this.lastStatValues[stat] !== undefined && this.lastStatValues[stat] !== currentStats[stat]) {
                this.animateStatChange(stat, this.lastStatValues[stat], currentStats[stat]);
            }
        });
        
        this.lastStatValues = { ...currentStats };
    }

    animateStatChange(statName, oldValue, newValue) {
        const statFill = document.querySelector(`#game-${statName}`);
        if (statFill) {
            const changeClass = newValue > oldValue ? 'stat-change-positive' : 'stat-change-negative';
            statFill.classList.add(changeClass);
            
            setTimeout(() => {
                statFill.classList.remove(changeClass);
            }, 800);
        }
    }

    handleSpecialEvent(eventType) {
        switch (eventType) {
            case 'dating_opportunity':
                this.showSpecialModal('Dating Opportunity', 
                    'Someone attractive asked you out! Do you want to go on a date?',
                    [
                        { text: 'Yes, go on the date', action: () => this.startRelationship() },
                        { text: 'Politely decline', action: () => this.closeModal() }
                    ]
                );
                break;
            case 'marriage_proposal':
                this.showSpecialModal('Marriage Proposal', 
                    'Your partner proposed! Do you want to get married?',
                    [
                        { text: 'Yes, get married!', action: () => this.getMarried() },
                        { text: 'Not ready yet', action: () => this.closeModal() }
                    ]
                );
                break;
            case 'children_opportunity':
                this.showSpecialModal('Starting a Family', 
                    'Do you want to try for a baby?',
                    [
                        { text: 'Yes, try for a baby', action: () => this.tryForBaby() },
                        { text: 'Not right now', action: () => this.closeModal() }
                    ]
                );
                break;
        }
    }

    showSpecialModal(title, message, choices) {
        let modalContent = `<h3>${title}</h3><p>${message}</p>`;
        choices.forEach((choice, index) => {
            modalContent += `<button onclick="${choice.action.toString()}" style="margin: 5px; padding: 10px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">${choice.text}</button>`;
        });
        this.showModal(modalContent);
    }

    startRelationship() {
        const names = ['Alex', 'Jordan', 'Casey', 'Taylor', 'Morgan', 'Riley', 'Avery', 'Quinn'];
        const name = names[Math.floor(Math.random() * names.length)];
        
        const partner = {
            name: name,
            age: this.character.age + Math.floor(Math.random() * 6) - 3,
            relationship: 'Dating',
            relationshipLevel: 50 + Math.floor(Math.random() * 30)
        };
        
        this.relationships.push(partner);
        this.gameStats.relationshipsHad++;
        this.showNotification(`You're now dating ${name}!`, 'success');
        this.closeModal();
    }

    getMarried() {
        if (this.relationships.length > 0) {
            const partner = this.relationships[0];
            this.character.spouse = {
                name: partner.name,
                age: partner.age,
                relationshipLevel: partner.relationshipLevel
            };
            
            this.relationships = this.relationships.filter(r => r.name !== partner.name);
            this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 20);
            this.character.money = Math.max(0, this.character.money - 5000); // Wedding costs
            
            this.showNotification(`Congratulations! You married ${partner.name}!`, 'success');
        }
        this.closeModal();
    }

    tryForBaby() {
        if (Math.random() < 0.3) { // 30% chance
            const names = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'William', 'Sophia', 'James'];
            const name = names[Math.floor(Math.random() * names.length)];
            
            const child = {
                name: name,
                age: 0,
                relationship: 'Child'
            };
            
            this.character.children.push(child);
            this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 25);
            this.character.money = Math.max(0, this.character.money - 1000); // Hospital costs
            
            this.showNotification(`Congratulations! You had a baby named ${name}!`, 'success');
        } else {
            this.showNotification('No luck this time, but keep trying!', 'info');
        }
        this.closeModal();
    }

    showCrimeMenu() {
        const crimes = [
            { name: 'Pickpocket', difficulty: 0.7, reward: 100, jail: 1, description: 'Steal from someone\'s pocket' },
            { name: 'Shoplift', difficulty: 0.6, reward: 200, jail: 2, description: 'Steal from a store' },
            { name: 'Burglary', difficulty: 0.4, reward: 1000, jail: 5, description: 'Break into a house' },
            { name: 'Bank Robbery', difficulty: 0.2, reward: 10000, jail: 15, description: 'Rob a bank' },
            { name: 'Grand Theft Auto', difficulty: 0.3, reward: 5000, jail: 10, description: 'Steal a car' }
        ];
        
        let modalContent = '<h3>🚔 Crime Menu</h3><p>Choose your crime (Warning: You might get caught!)</p>';
        crimes.forEach((crime, index) => {
            modalContent += `<button onclick="game.commitCrime(${index})" style="margin: 5px; padding: 10px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">${crime.name} - $${crime.reward} (${Math.round(crime.difficulty * 100)}% success)</button>`;
        });
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Cancel</button>';
        
        this.showModal(modalContent);
    }

    commitCrime(crimeIndex) {
        const crimes = [
            { name: 'Pickpocket', difficulty: 0.7, reward: 100, jail: 1, description: 'Steal from someone\'s pocket' },
            { name: 'Shoplift', difficulty: 0.6, reward: 200, jail: 2, description: 'Steal from a store' },
            { name: 'Burglary', difficulty: 0.4, reward: 1000, jail: 5, description: 'Break into a house' },
            { name: 'Bank Robbery', difficulty: 0.2, reward: 10000, jail: 15, description: 'Rob a bank' },
            { name: 'Grand Theft Auto', difficulty: 0.3, reward: 5000, jail: 10, description: 'Steal a car' }
        ];
        
        const crime = crimes[crimeIndex];
        this.gameStats.crimesCommitted++;
        
        if (Math.random() < crime.difficulty) {
            // Success
            this.character.money += crime.reward;
            this.character.stats.happiness += 10;
            this.character.karma = (this.character.karma || 0) - 10;
            this.showNotification(`Crime successful! You gained $${crime.reward}`, 'success');
        } else {
            // Caught
            this.character.criminalRecord.push({
                crime: crime.name,
                age: this.character.age,
                sentence: crime.jail
            });
            this.character.stats.happiness -= 20;
            this.character.money = Math.max(0, this.character.money - 1000); // Legal fees
            this.showNotification(`You were caught! Sentenced to ${crime.jail} years. Legal fees: $1000`, 'error');
        }
        
        this.closeModal();
        this.updateGameDisplay();
    }

    showGambling() {
        let modalContent = '<h3>🎰 Gambling</h3><p>Try your luck!</p>';
        modalContent += '<button onclick="game.gamble(100)" style="margin: 5px; padding: 10px; background: #ff9800; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Bet $100 (Low Risk)</button>';
        modalContent += '<button onclick="game.gamble(500)" style="margin: 5px; padding: 10px; background: #ff5722; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Bet $500 (Medium Risk)</button>';
        modalContent += '<button onclick="game.gamble(1000)" style="margin: 5px; padding: 10px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Bet $1000 (High Risk)</button>';
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Cancel</button>';
        
        this.showModal(modalContent);
    }

    gamble(amount) {
        if (this.character.money < amount) {
            this.showNotification('Not enough money to gamble!', 'error');
            this.closeModal();
            return;
        }
        
        this.character.money -= amount;
        
        if (Math.random() < 0.4) { // 40% chance to win
            const winnings = amount * (1.5 + Math.random() * 2); // 1.5x to 3.5x
            this.character.money += Math.floor(winnings);
            this.character.stats.happiness += 15;
            this.showNotification(`You won $${Math.floor(winnings)}!`, 'success');
        } else {
            this.character.stats.happiness -= 10;
            this.showNotification(`You lost $${amount}!`, 'error');
        }
        
        this.closeModal();
        this.updateGameDisplay();
    }

    showTravel() {
        const destinations = [
            { name: 'Paris', cost: 2000, happiness: 15, culture: 5 },
            { name: 'Tokyo', cost: 3000, happiness: 20, intelligence: 3 },
            { name: 'New York', cost: 1500, happiness: 12, looks: 2 },
            { name: 'London', cost: 2500, happiness: 18, intelligence: 4 },
            { name: 'Bali', cost: 1800, happiness: 25, health: 5 }
        ];
        
        let modalContent = '<h3>✈️ Travel</h3><p>Choose your destination:</p>';
        destinations.forEach((dest, index) => {
            modalContent += `<button onclick="game.travel(${index})" style="margin: 5px; padding: 10px; background: #2196f3; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">${dest.name} - $${dest.cost}</button>`;
        });
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Cancel</button>';
        
        this.showModal(modalContent);
    }

    travel(destIndex) {
        const destinations = [
            { name: 'Paris', cost: 2000, happiness: 15, culture: 5 },
            { name: 'Tokyo', cost: 3000, happiness: 20, intelligence: 3 },
            { name: 'New York', cost: 1500, happiness: 12, looks: 2 },
            { name: 'London', cost: 2500, happiness: 18, intelligence: 4 },
            { name: 'Bali', cost: 1800, happiness: 25, health: 5 }
        ];
        
        const destination = destinations[destIndex];
        
        if (this.character.money < destination.cost) {
            this.showNotification('Not enough money to travel!', 'error');
            this.closeModal();
            return;
        }
        
        this.character.money -= destination.cost;
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + destination.happiness);
        
        if (destination.intelligence) {
            this.character.stats.intelligence = Math.min(100, this.character.stats.intelligence + destination.intelligence);
        }
        if (destination.looks) {
            this.character.stats.looks = Math.min(100, this.character.stats.looks + destination.looks);
        }
        if (destination.health) {
            this.character.stats.health = Math.min(100, this.character.stats.health + destination.health);
        }
        
        this.showNotification(`You had an amazing trip to ${destination.name}!`, 'success');
        this.closeModal();
        this.updateGameDisplay();
    }

    findDate() {
        if (Math.random() < 0.6) { // 60% chance to find someone
            this.startRelationship();
        } else {
            this.showNotification('No luck finding a date today. Try again later!', 'info');
        }
        this.closeModal();
    }

    showAchievements() {
        let modalContent = '<h3>🏆 Achievements</h3>';
        
        Object.keys(this.achievements).forEach(key => {
            const achievement = this.achievements[key];
            const status = achievement.unlocked ? '✅' : '❌';
            modalContent += `<p>${status} ${achievement.icon} <strong>${achievement.name}</strong><br><small>${achievement.description}</small></p>`;
        });
        
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';
        
        this.showModal(modalContent);
    }

    generateHealthEvent() {
        const healthEvents = [
            { name: 'Common Cold', severity: 'mild', effects: { health: -5 }, cost: 50, description: 'You caught a cold' },
            { name: 'Food Poisoning', severity: 'mild', effects: { health: -10 }, cost: 100, description: 'You got food poisoning' },
            { name: 'Broken Bone', severity: 'moderate', effects: { health: -15 }, cost: 1000, description: 'You broke a bone' },
            { name: 'Appendicitis', severity: 'severe', effects: { health: -25 }, cost: 5000, description: 'You need emergency surgery' },
            { name: 'Diabetes', severity: 'chronic', effects: { health: -2 }, cost: 200, description: 'You developed diabetes', chronic: true },
            { name: 'High Blood Pressure', severity: 'chronic', effects: { health: -1 }, cost: 150, description: 'You have high blood pressure', chronic: true }
        ];
        
        const event = healthEvents[Math.floor(Math.random() * healthEvents.length)];
        
        // Apply immediate effects
        this.character.stats.health = Math.max(0, this.character.stats.health + event.effects.health);
        
        // Add to health conditions if chronic
        if (event.chronic) {
            const existingCondition = this.character.healthConditions.find(c => c.name === event.name);
            if (!existingCondition) {
                this.character.healthConditions.push({
                    name: event.name,
                    severity: event.severity,
                    effects: event.effects,
                    treatmentCost: event.cost,
                    description: event.description
                });
            }
        }
        
        let modalContent = `<h3>🏥 Health Event</h3><p>${event.description}. Treatment cost: $${event.cost}. Do you want to get treatment?</p>`;
        modalContent += `<button onclick="game.getTreatment(${JSON.stringify(event).replace(/"/g, '&quot;')})" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer;">Get Treatment</button>`;
        modalContent += '<button onclick="game.closeModal()" style="margin: 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Ignore It</button>';
        
        this.showModal(modalContent);
    }

    getTreatment(healthEvent) {
        if (this.character.money >= healthEvent.cost) {
            this.character.money -= healthEvent.cost;
            
            if (healthEvent.chronic) {
                // Remove chronic condition
                this.character.healthConditions = this.character.healthConditions.filter(c => c.name !== healthEvent.name);
                this.showNotification(`You successfully treated your ${healthEvent.name}!`, 'success');
            } else {
                // Restore some health for acute conditions
                this.character.stats.health = Math.min(100, this.character.stats.health + Math.abs(healthEvent.effects.health) * 0.8);
                this.showNotification('Treatment successful! You feel much better.', 'success');
            }
        } else {
            this.showNotification('You cannot afford the treatment!', 'error');
        }
        this.closeModal();
        this.updateGameDisplay();
    }

    showHealthMenu() {
        let modalContent = '<h3>🏥 Health</h3>';
        
        modalContent += `<p><strong>Current Health:</strong> ${Math.round(this.character.stats.health)}%</p>`;
        
        if (this.character.healthConditions.length > 0) {
            modalContent += '<p><strong>Health Conditions:</strong></p><ul>';
            this.character.healthConditions.forEach(condition => {
                modalContent += `<li>${condition.name} (${condition.severity}) - Treatment: $${condition.treatmentCost}</li>`;
            });
            modalContent += '</ul>';
            
            modalContent += '<button onclick="game.treatAllConditions()" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Treat All Conditions</button>';
        } else {
            modalContent += '<p>You are in good health! 🎉</p>';
        }
        
        modalContent += '<button onclick="game.getCheckup()" style="margin: 5px; padding: 10px; background: #2196f3; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Get Health Checkup ($200)</button>';
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';
        
        this.showModal(modalContent);
    }

    treatAllConditions() {
        const totalCost = this.character.healthConditions.reduce((sum, condition) => sum + condition.treatmentCost, 0);
        
        if (this.character.money >= totalCost) {
            this.character.money -= totalCost;
            this.character.healthConditions = [];
            this.character.stats.health = Math.min(100, this.character.stats.health + 20);
            this.showNotification(`All conditions treated for $${totalCost}!`, 'success');
        } else {
            this.showNotification('You cannot afford to treat all conditions!', 'error');
        }
        this.closeModal();
        this.updateGameDisplay();
    }

    getCheckup() {
        if (this.character.money >= 200) {
            this.character.money -= 200;
            this.character.stats.health = Math.min(100, this.character.stats.health + 5);
            
            if (Math.random() < 0.3) {
                this.showNotification('Checkup revealed early signs of a condition that was successfully treated!', 'success');
                this.character.stats.health = Math.min(100, this.character.stats.health + 10);
            } else {
                this.showNotification('Checkup complete! You are in good health.', 'success');
            }
        } else {
            this.showNotification('You cannot afford a checkup!', 'error');
        }
        this.closeModal();
        this.updateGameDisplay();
    }

    showPetsMenu() {
        let modalContent = '<h3>🐾 Pets</h3>';
        
        if (this.character.pets.length > 0) {
            modalContent += '<p><strong>Your Pets:</strong></p><ul>';
            this.character.pets.forEach(pet => {
                modalContent += `<li>${pet.name} the ${pet.type} (Age ${pet.age}/${pet.lifespan}) - Happiness: ${pet.happiness}%</li>`;
            });
            modalContent += '</ul>';
            
            modalContent += '<button onclick="game.carePets()" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Care for Pets ($50)</button>';
        } else {
            modalContent += '<p>You don\'t have any pets yet.</p>';
        }
        
        modalContent += '<button onclick="game.adoptPet()" style="margin: 5px; padding: 10px; background: #ff9800; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Adopt a Pet ($500)</button>';
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';
        
        this.showModal(modalContent);
    }

    adoptPet() {
        if (this.character.money >= 500) {
            const petTypes = [
                { type: 'Dog', lifespan: 12, happiness: 80 },
                { type: 'Cat', lifespan: 15, happiness: 70 },
                { type: 'Bird', lifespan: 8, happiness: 60 },
                { type: 'Fish', lifespan: 3, happiness: 40 },
                { type: 'Hamster', lifespan: 2, happiness: 50 }
            ];
            
            const petNames = ['Buddy', 'Luna', 'Max', 'Bella', 'Charlie', 'Lucy', 'Cooper', 'Daisy'];
            
            const petType = petTypes[Math.floor(Math.random() * petTypes.length)];
            const petName = petNames[Math.floor(Math.random() * petNames.length)];
            
            const newPet = {
                name: petName,
                type: petType.type,
                age: 0,
                lifespan: petType.lifespan,
                happiness: petType.happiness
            };
            
            this.character.pets.push(newPet);
            this.character.money -= 500;
            this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 15);
            
            this.showNotification(`You adopted ${petName} the ${petType.type}!`, 'success');
        } else {
            this.showNotification('You cannot afford to adopt a pet!', 'error');
        }
        this.closeModal();
        this.updateGameDisplay();
    }

    carePets() {
        if (this.character.money >= 50) {
            this.character.money -= 50;
            
            this.character.pets.forEach(pet => {
                pet.happiness = Math.min(100, pet.happiness + 20);
            });
            
            this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 10);
            this.showNotification('You spent quality time caring for your pets!', 'success');
        } else {
            this.showNotification('You cannot afford pet care!', 'error');
        }
        this.closeModal();
        this.updateGameDisplay();
    }

    showSocialMenu() {
        let modalContent = '<h3>📱 Social Media</h3>';
        
        modalContent += `<p><strong>Followers:</strong> ${this.character.socialMedia.followers.toLocaleString()}</p>`;
        modalContent += `<p><strong>Fame Level:</strong> ${this.character.socialMedia.fame}%</p>`;
        modalContent += `<p><strong>Posts:</strong> ${this.character.socialMedia.posts}</p>`;
        
        modalContent += '<button onclick="game.createPost()" style="margin: 5px; padding: 10px; background: #e91e63; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Create Post</button>';
        modalContent += '<button onclick="game.goLive()" style="margin: 5px; padding: 10px; background: #9c27b0; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Go Live ($100)</button>';
        modalContent += '<button onclick="game.buyFollowers()" style="margin: 5px; padding: 10px; background: #ff5722; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Buy Followers ($1000)</button>';
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';
        
        this.showModal(modalContent);
    }

    createPost() {
        const postTypes = [
            { type: 'selfie', followers: 50, fame: 2, happiness: 5 },
            { type: 'lifestyle', followers: 30, fame: 1, happiness: 3 },
            { type: 'funny meme', followers: 100, fame: 3, happiness: 8 },
            { type: 'inspirational quote', followers: 75, fame: 2, happiness: 5 },
            { type: 'food photo', followers: 40, fame: 1, happiness: 4 }
        ];
        
        const post = postTypes[Math.floor(Math.random() * postTypes.length)];
        
        this.character.socialMedia.posts++;
        this.character.socialMedia.followers += post.followers;
        this.character.socialMedia.fame = Math.min(100, this.character.socialMedia.fame + post.fame);
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + post.happiness);
        
        this.showNotification(`Your ${post.type} post gained ${post.followers} followers!`, 'success');
        this.closeModal();
        this.updateGameDisplay();
    }

    goLive() {
        if (this.character.money >= 100) {
            this.character.money -= 100;
            
            const viewers = Math.floor(Math.random() * this.character.socialMedia.followers * 0.1) + 10;
            const newFollowers = Math.floor(viewers * 0.3);
            const donations = Math.floor(viewers * (Math.random() * 5));
            
            this.character.socialMedia.followers += newFollowers;
            this.character.socialMedia.fame = Math.min(100, this.character.socialMedia.fame + 5);
            this.character.money += donations;
            this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 10);
            
            this.showNotification(`Live stream had ${viewers} viewers! Gained ${newFollowers} followers and $${donations} in donations!`, 'success');
        } else {
            this.showNotification('You cannot afford to go live!', 'error');
        }
        this.closeModal();
        this.updateGameDisplay();
    }

    buyFollowers() {
        if (this.character.money >= 1000) {
            this.character.money -= 1000;
            const boughtFollowers = Math.floor(Math.random() * 5000) + 1000;
            
            this.character.socialMedia.followers += boughtFollowers;
            this.character.socialMedia.fame = Math.min(100, this.character.socialMedia.fame + 3);
            
            this.showNotification(`You bought ${boughtFollowers.toLocaleString()} followers!`, 'success');
        } else {
            this.showNotification('You cannot afford to buy followers!', 'error');
        }
        this.closeModal();
        this.updateGameDisplay();
    }

    handleInheritance() {
        const inheritanceTypes = [
            { type: 'distant relative', amount: 5000, probability: 0.6 },
            { type: 'grandparent', amount: 25000, probability: 0.25 },
            { type: 'wealthy uncle', amount: 100000, probability: 0.1 },
            { type: 'family friend', amount: 15000, probability: 0.05 }
        ];

        const inheritance = inheritanceTypes[Math.floor(Math.random() * inheritanceTypes.length)];
        
        if (Math.random() < inheritance.probability) {
            const amount = Math.floor(inheritance.amount * (0.8 + Math.random() * 0.4));
            this.character.money += amount;
            this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 10);
            
            this.showNotification(`You inherited $${amount.toLocaleString()} from a ${inheritance.type}!`, 'success');
        }
    }

    showInheritanceMenu() {
        let modalContent = '<h3>💰 Inheritance & Wealth</h3>';
        
        modalContent += `<p><strong>Current Wealth:</strong> $${this.character.money.toLocaleString()}</p>`;
        modalContent += `<p><strong>Net Worth:</strong> $${(this.character.money + this.character.assets.reduce((sum, asset) => sum + asset.value, 0)).toLocaleString()}</p>`;
        
        if (this.character.children && this.character.children.length > 0) {
            modalContent += '<p><strong>Estate Planning:</strong></p>';
            modalContent += '<button onclick="game.createWill()" style="margin: 5px; padding: 10px; background: #795548; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Create/Update Will ($1000)</button>';
        }
        
        modalContent += '<button onclick="game.investMoney()" style="margin: 5px; padding: 10px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Invest Money</button>';
        modalContent += '<button onclick="game.buyProperty()" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Buy Property</button>';
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';
        
        this.showModal(modalContent);
    }

    createWill() {
        if (this.character.money >= 1000) {
            this.character.money -= 1000;
            this.character.hasWill = true;
            
            this.showNotification('Will created! Your assets will be distributed to your children.', 'success');
        } else {
            this.showNotification('You cannot afford to create a will!', 'error');
        }
        this.closeModal();
        this.updateGameDisplay();
    }

    investMoney() {
        let modalContent = '<h3>💹 Investment Options</h3>';
        
        modalContent += '<button onclick="game.makeInvestment(\'stocks\', 1000, 0.15)" style="margin: 5px; padding: 10px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Buy Stocks ($1000) - High Risk</button>';
        modalContent += '<button onclick="game.makeInvestment(\'bonds\', 5000, 0.05)" style="margin: 5px; padding: 10px; background: #ff9800; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Buy Bonds ($5000) - Low Risk</button>';
        modalContent += '<button onclick="game.makeInvestment(\'crypto\', 2000, 0.25)" style="margin: 5px; padding: 10px; background: #9c27b0; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Buy Crypto ($2000) - Very High Risk</button>';
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';
        
        this.showModal(modalContent);
    }

    makeInvestment(type, cost, volatility) {
        if (this.character.money >= cost) {
            this.character.money -= cost;
            
            const outcome = Math.random();
            let result;
            
            if (outcome < 0.3) {
                // Loss
                const loss = Math.floor(cost * (0.1 + Math.random() * volatility));
                result = -loss;
                this.showNotification(`Your ${type} investment lost $${loss.toLocaleString()}!`, 'error');
            } else if (outcome < 0.7) {
                // Small gain
                const gain = Math.floor(cost * (0.05 + Math.random() * 0.1));
                result = gain;
                this.character.money += cost + gain;
                this.showNotification(`Your ${type} investment gained $${gain.toLocaleString()}!`, 'success');
            } else {
                // Big gain
                const gain = Math.floor(cost * (0.2 + Math.random() * volatility));
                result = gain;
                this.character.money += cost + gain;
                this.showNotification(`Your ${type} investment made a huge gain of $${gain.toLocaleString()}!`, 'success');
            }
        } else {
            this.showNotification(`You cannot afford this ${type} investment!`, 'error');
        }
        this.closeModal();
        this.updateGameDisplay();
    }

    buyProperty() {
        const properties = [
            { name: 'Small Apartment', cost: 50000, value: 55000 },
            { name: 'House', cost: 150000, value: 160000 },
            { name: 'Luxury Condo', cost: 300000, value: 320000 },
            { name: 'Mansion', cost: 1000000, value: 1100000 }
        ];
        
        let modalContent = '<h3>🏠 Property Market</h3>';
        
        properties.forEach(property => {
            if (this.character.money >= property.cost) {
                modalContent += `<button onclick="game.purchaseProperty('${property.name}', ${property.cost}, ${property.value})" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">${property.name} - $${property.cost.toLocaleString()}</button>`;
            } else {
                modalContent += `<button disabled style="margin: 5px; padding: 10px; background: #ccc; color: #666; border: none; border-radius: 5px; cursor: not-allowed; display: block; width: 100%;">${property.name} - $${property.cost.toLocaleString()} (Can't afford)</button>`;
            }
        });
        
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';
        
        this.showModal(modalContent);
    }

    purchaseProperty(name, cost, value) {
        this.character.money -= cost;
        this.character.assets.push({ name, value, type: 'property' });
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 15);
        
        this.showNotification(`You bought a ${name}!`, 'success');
        this.closeModal();
        this.updateGameDisplay();
    }

    showBusinessMenu() {
        let modalContent = '<h3>🏢 Business Empire</h3>';

        modalContent += `<p><strong>Total Businesses:</strong> ${this.character.businesses.length}</p>`;
        
        if (this.character.businesses.length > 0) {
            modalContent += '<p><strong>Your Businesses:</strong></p>';
            modalContent += '<ul>';
            this.character.businesses.forEach((business, index) => {
                modalContent += `<li>${business.name} - Monthly Revenue: $${business.monthlyRevenue.toLocaleString()} (Total: $${business.totalRevenue.toLocaleString()})</li>`;
            });
            modalContent += '</ul>';
        }

        modalContent += '<button onclick="game.startBusiness()" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Start New Business ($50,000)</button>';
        modalContent += '<button onclick="game.expandBusiness()" style="margin: 5px; padding: 10px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Expand Business</button>';
        modalContent += '<button onclick="game.sellBusiness()" style="margin: 5px; padding: 10px; background: #ff5722; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Sell Business</button>';
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';

        this.showModal(modalContent);
    }

    startBusiness() {
        if (this.character.money >= 50000) {
            const businessTypes = [
                { name: 'Coffee Shop', cost: 50000, revenue: 3000 },
                { name: 'Restaurant', cost: 75000, revenue: 5000 },
                { name: 'Tech Startup', cost: 100000, revenue: 8000 },
                { name: 'Retail Store', cost: 60000, revenue: 4000 },
                { name: 'Consulting Firm', cost: 40000, revenue: 6000 }
            ];

            let modalContent = '<h3>🚀 Start a Business</h3>';
            modalContent += '<p>Choose a business type:</p>';

            businessTypes.forEach((business, index) => {
                if (this.character.money >= business.cost) {
                    modalContent += `<button onclick="game.createBusiness('${business.name}', ${business.cost}, ${business.revenue})" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">${business.name} - $${business.cost.toLocaleString()} (Monthly: $${business.revenue.toLocaleString()})</button>`;
                } else {
                    modalContent += `<button disabled style="margin: 5px; padding: 10px; background: #ccc; color: #666; border: none; border-radius: 5px; cursor: not-allowed; display: block; width: 100%;">${business.name} - $${business.cost.toLocaleString()} (Not enough money)</button>`;
                }
            });

            modalContent += '<button onclick="game.showBusinessMenu()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Back</button>';

            this.showModal(modalContent);
        } else {
            this.showNotification('You need at least $50,000 to start a business!', 'error');
        }
    }

    createBusiness(name, cost, revenue) {
        this.character.money -= cost;
        
        const newBusiness = {
            name: name,
            cost: cost,
            monthlyRevenue: revenue,
            totalRevenue: 0,
            age: 0
        };

        this.character.businesses.push(newBusiness);
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 20);

        this.showNotification(`You started ${name}! Monthly revenue: $${revenue.toLocaleString()}`, 'success');
        this.showBusinessMenu();
        this.updateGameDisplay();
    }

    expandBusiness() {
        if (this.character.businesses.length === 0) {
            this.showNotification('You need to own a business first!', 'error');
            return;
        }

        let modalContent = '<h3>📈 Expand Business</h3>';
        modalContent += '<p>Choose a business to expand:</p>';

        this.character.businesses.forEach((business, index) => {
            const expansionCost = Math.floor(business.cost * 0.5);
            if (this.character.money >= expansionCost) {
                modalContent += `<button onclick="game.expandSpecificBusiness(${index})" style="margin: 5px; padding: 10px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">${business.name} - Expand for $${expansionCost.toLocaleString()}</button>`;
            } else {
                modalContent += `<button disabled style="margin: 5px; padding: 10px; background: #ccc; color: #666; border: none; border-radius: 5px; cursor: not-allowed; display: block; width: 100%;">${business.name} - $${expansionCost.toLocaleString()} (Not enough money)</button>`;
            }
        });

        modalContent += '<button onclick="game.showBusinessMenu()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Back</button>';

        this.showModal(modalContent);
    }

    expandSpecificBusiness(index) {
        const business = this.character.businesses[index];
        const expansionCost = Math.floor(business.cost * 0.5);
        
        this.character.money -= expansionCost;
        business.monthlyRevenue = Math.floor(business.monthlyRevenue * 1.5);
        business.cost += expansionCost;

        this.showNotification(`${business.name} expanded! New monthly revenue: $${business.monthlyRevenue.toLocaleString()}`, 'success');
        this.showBusinessMenu();
        this.updateGameDisplay();
    }

    sellBusiness() {
        if (this.character.businesses.length === 0) {
            this.showNotification('You don\'t own any businesses to sell!', 'error');
            return;
        }

        let modalContent = '<h3>💰 Sell Business</h3>';
        modalContent += '<p>Choose a business to sell:</p>';

        this.character.businesses.forEach((business, index) => {
            const sellPrice = Math.floor(business.cost * 0.8 + business.totalRevenue * 0.3);
            modalContent += `<button onclick="game.sellSpecificBusiness(${index})" style="margin: 5px; padding: 10px; background: #ff5722; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">${business.name} - Sell for $${sellPrice.toLocaleString()}</button>`;
        });

        modalContent += '<button onclick="game.showBusinessMenu()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Back</button>';

        this.showModal(modalContent);
    }

    sellSpecificBusiness(index) {
        const business = this.character.businesses[index];
        const sellPrice = Math.floor(business.cost * 0.8 + business.totalRevenue * 0.3);
        
        this.character.money += sellPrice;
        this.character.businesses.splice(index, 1);

        this.showNotification(`You sold ${business.name} for $${sellPrice.toLocaleString()}!`, 'success');
        this.showBusinessMenu();
        this.updateGameDisplay();
    }

    showSportsMenu() {
        let modalContent = '<h3>⚽ Sports & Fitness</h3>';

        modalContent += `<p><strong>Fitness Level:</strong> ${this.character.sports.fitness}/100</p>`;
        modalContent += `<p><strong>Competitions Won:</strong> ${this.character.sports.competitions}</p>`;
        
        if (this.character.sports.activities.length > 0) {
            modalContent += '<p><strong>Your Sports:</strong></p>';
            modalContent += '<ul>';
            this.character.sports.activities.forEach(sport => {
                modalContent += `<li>${sport.name} - Skill Level: ${sport.skill}/100</li>`;
            });
            modalContent += '</ul>';
        }

        modalContent += '<button onclick="game.startSport()" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Start New Sport</button>';
        modalContent += '<button onclick="game.trainSports()" style="margin: 5px; padding: 10px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Train & Exercise</button>';
        modalContent += '<button onclick="game.enterCompetition()" style="margin: 5px; padding: 10px; background: #FF9800; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Enter Competition</button>';
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';

        this.showModal(modalContent);
    }

    startSport() {
        const sportTypes = [
            { name: 'Soccer', cost: 500, difficulty: 30 },
            { name: 'Basketball', cost: 300, difficulty: 25 },
            { name: 'Tennis', cost: 800, difficulty: 40 },
            { name: 'Swimming', cost: 600, difficulty: 35 },
            { name: 'Running', cost: 100, difficulty: 15 },
            { name: 'Boxing', cost: 700, difficulty: 45 },
            { name: 'Golf', cost: 1200, difficulty: 50 }
        ];

        let modalContent = '<h3>🏃 Start a Sport</h3>';
        modalContent += '<p>Choose a sport to begin:</p>';

        sportTypes.forEach(sport => {
            const alreadyPlaying = this.character.sports.activities.find(s => s.name === sport.name);
            if (!alreadyPlaying) {
                if (this.character.money >= sport.cost) {
                    modalContent += `<button onclick="game.learnSport('${sport.name}', ${sport.cost}, ${sport.difficulty})" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">${sport.name} - $${sport.cost.toLocaleString()} (Difficulty: ${sport.difficulty})</button>`;
                } else {
                    modalContent += `<button disabled style="margin: 5px; padding: 10px; background: #ccc; color: #666; border: none; border-radius: 5px; cursor: not-allowed; display: block; width: 100%;">${sport.name} - $${sport.cost.toLocaleString()} (Not enough money)</button>`;
                }
            } else {
                modalContent += `<button disabled style="margin: 5px; padding: 10px; background: #ccc; color: #666; border: none; border-radius: 5px; cursor: not-allowed; display: block; width: 100%;">${sport.name} - Already playing</button>`;
            }
        });

        modalContent += '<button onclick="game.showSportsMenu()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Back</button>';

        this.showModal(modalContent);
    }

    learnSport(name, cost, difficulty) {
        this.character.money -= cost;
        
        const newSport = {
            name: name,
            skill: Math.max(10, 50 - difficulty + Math.floor(Math.random() * 20)),
            cost: cost,
            difficulty: difficulty
        };

        this.character.sports.activities.push(newSport);
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 15);
        this.character.sports.fitness = Math.min(100, this.character.sports.fitness + 10);

        this.showNotification(`You started playing ${name}! Initial skill: ${newSport.skill}`, 'success');
        this.showSportsMenu();
        this.updateGameDisplay();
    }

    trainSports() {
        if (this.character.sports.activities.length === 0) {
            // General fitness training
            const fitnessGain = Math.floor(Math.random() * 15) + 5;
            const happinessGain = Math.floor(Math.random() * 10) + 5;
            
            this.character.sports.fitness = Math.min(100, this.character.sports.fitness + fitnessGain);
            this.character.stats.happiness = Math.min(100, this.character.stats.happiness + happinessGain);
            this.character.stats.health = Math.min(100, this.character.stats.health + 5);
            
            this.showNotification(`You did general fitness training! Fitness +${fitnessGain}, Happiness +${happinessGain}`, 'success');
            this.showSportsMenu();
            this.updateGameDisplay();
            return;
        }

        let modalContent = '<h3>🏋️ Training Session</h3>';
        modalContent += '<p>Choose what to train:</p>';

        modalContent += '<button onclick="game.doGeneralTraining()" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">General Fitness Training</button>';

        this.character.sports.activities.forEach((sport, index) => {
            modalContent += `<button onclick="game.trainSpecificSport(${index})" style="margin: 5px; padding: 10px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Train ${sport.name} (Skill: ${sport.skill})</button>`;
        });

        modalContent += '<button onclick="game.showSportsMenu()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Back</button>';

        this.showModal(modalContent);
    }

    doGeneralTraining() {
        const fitnessGain = Math.floor(Math.random() * 15) + 5;
        const happinessGain = Math.floor(Math.random() * 10) + 5;
        
        this.character.sports.fitness = Math.min(100, this.character.sports.fitness + fitnessGain);
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + happinessGain);
        this.character.stats.health = Math.min(100, this.character.stats.health + 5);
        
        this.showNotification(`Great workout! Fitness +${fitnessGain}, Happiness +${happinessGain}, Health +5`, 'success');
        this.showSportsMenu();
        this.updateGameDisplay();
    }

    trainSpecificSport(index) {
        const sport = this.character.sports.activities[index];
        const skillGain = Math.floor(Math.random() * 10) + 3;
        const fitnessGain = Math.floor(Math.random() * 8) + 2;
        
        sport.skill = Math.min(100, sport.skill + skillGain);
        this.character.sports.fitness = Math.min(100, this.character.sports.fitness + fitnessGain);
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 8);
        this.character.stats.health = Math.min(100, this.character.stats.health + 3);
        
        this.showNotification(`${sport.name} training complete! Skill +${skillGain}, Fitness +${fitnessGain}`, 'success');
        this.showSportsMenu();
        this.updateGameDisplay();
    }

    enterCompetition() {
        if (this.character.sports.activities.length === 0) {
            this.showNotification('You need to learn a sport first!', 'error');
            return;
        }

        let modalContent = '<h3>🏆 Enter Competition</h3>';
        modalContent += '<p>Choose a sport to compete in:</p>';

        this.character.sports.activities.forEach((sport, index) => {
            if (sport.skill >= 30) {
                modalContent += `<button onclick="game.compete(${index})" style="margin: 5px; padding: 10px; background: #FF9800; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">${sport.name} Competition (Skill: ${sport.skill})</button>`;
            } else {
                modalContent += `<button disabled style="margin: 5px; padding: 10px; background: #ccc; color: #666; border: none; border-radius: 5px; cursor: not-allowed; display: block; width: 100%;">${sport.name} - Need skill 30+ (Current: ${sport.skill})</button>`;
            }
        });

        modalContent += '<button onclick="game.showSportsMenu()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Back</button>';

        this.showModal(modalContent);
    }

    compete(index) {
        const sport = this.character.sports.activities[index];
        const competitionDifficulty = Math.floor(Math.random() * 80) + 20;
        const performance = sport.skill + this.character.sports.fitness * 0.3 + Math.floor(Math.random() * 30);
        
        if (performance > competitionDifficulty) {
            // Won the competition
            const prize = Math.floor(Math.random() * 5000) + 1000;
            const skillGain = Math.floor(Math.random() * 8) + 2;
            
            this.character.money += prize;
            this.character.sports.competitions += 1;
            sport.skill = Math.min(100, sport.skill + skillGain);
            this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 25);
            this.character.fame = Math.min(100, this.character.fame + 10);
            
            this.showNotification(`🏆 You won the ${sport.name} competition! Prize: $${prize.toLocaleString()}, Skill +${skillGain}`, 'success');
        } else {
            // Lost the competition
            const skillGain = Math.floor(Math.random() * 3) + 1;
            sport.skill = Math.min(100, sport.skill + skillGain);
            this.character.stats.happiness = Math.max(0, this.character.stats.happiness - 10);
            
            this.showNotification(`You didn't win this time, but gained experience! Skill +${skillGain}`, 'info');
        }
        
        this.showSportsMenu();
        this.updateGameDisplay();
    }

    showMusicMenu() {
        let modalContent = '<h3>🎵 Music Career</h3>';

        modalContent += `<p><strong>Music Skill:</strong> ${this.character.music.musicSkill}/100</p>`;
        modalContent += `<p><strong>Fanbase:</strong> ${this.character.music.fanbase.toLocaleString()}</p>`;
        modalContent += `<p><strong>Performances:</strong> ${this.character.music.performances}</p>`;
        modalContent += `<p><strong>Albums Released:</strong> ${this.character.music.albums.length}</p>`;
        
        if (this.character.music.instruments.length > 0) {
            modalContent += '<p><strong>Your Instruments:</strong></p>';
            modalContent += '<ul>';
            this.character.music.instruments.forEach(instrument => {
                modalContent += `<li>${instrument.name} - Skill Level: ${instrument.skill}/100</li>`;
            });
            modalContent += '</ul>';
        }

        modalContent += '<button onclick="game.learnInstrument()" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Learn Instrument</button>';
        modalContent += '<button onclick="game.practiceMusic()" style="margin: 5px; padding: 10px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Practice Music</button>';
        modalContent += '<button onclick="game.performMusic()" style="margin: 5px; padding: 10px; background: #FF9800; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Perform Live</button>';
        modalContent += '<button onclick="game.recordAlbum()" style="margin: 5px; padding: 10px; background: #9C27B0; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Record Album</button>';
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';

        this.showModal(modalContent);
    }

    learnInstrument() {
        const instruments = [
            { name: 'Guitar', cost: 500, difficulty: 25 },
            { name: 'Piano', cost: 800, difficulty: 30 },
            { name: 'Drums', cost: 1200, difficulty: 35 },
            { name: 'Violin', cost: 600, difficulty: 40 },
            { name: 'Bass Guitar', cost: 700, difficulty: 28 },
            { name: 'Saxophone', cost: 900, difficulty: 45 },
            { name: 'Flute', cost: 300, difficulty: 20 }
        ];

        let modalContent = '<h3>🎸 Learn an Instrument</h3>';
        modalContent += '<p>Choose an instrument to learn:</p>';

        instruments.forEach(instrument => {
            const alreadyLearned = this.character.music.instruments.find(i => i.name === instrument.name);
            if (!alreadyLearned) {
                if (this.character.money >= instrument.cost) {
                    modalContent += `<button onclick="game.buyInstrument('${instrument.name}', ${instrument.cost}, ${instrument.difficulty})" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">${instrument.name} - $${instrument.cost.toLocaleString()} (Difficulty: ${instrument.difficulty})</button>`;
                } else {
                    modalContent += `<button disabled style="margin: 5px; padding: 10px; background: #ccc; color: #666; border: none; border-radius: 5px; cursor: not-allowed; display: block; width: 100%;">${instrument.name} - $${instrument.cost.toLocaleString()} (Not enough money)</button>`;
                }
            } else {
                modalContent += `<button disabled style="margin: 5px; padding: 10px; background: #ccc; color: #666; border: none; border-radius: 5px; cursor: not-allowed; display: block; width: 100%;">${instrument.name} - Already learned</button>`;
            }
        });

        modalContent += '<button onclick="game.showMusicMenu()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Back</button>';

        this.showModal(modalContent);
    }

    buyInstrument(name, cost, difficulty) {
        this.character.money -= cost;
        
        const newInstrument = {
            name: name,
            skill: Math.max(5, 40 - difficulty + Math.floor(Math.random() * 20)),
            cost: cost,
            difficulty: difficulty
        };

        this.character.music.instruments.push(newInstrument);
        this.character.music.musicSkill = Math.min(100, this.character.music.musicSkill + 10);
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 15);

        this.showNotification(`You learned ${name}! Initial skill: ${newInstrument.skill}`, 'success');
        this.showMusicMenu();
        this.updateGameDisplay();
    }

    practiceMusic() {
        if (this.character.music.instruments.length === 0) {
            this.showNotification('You need to learn an instrument first!', 'error');
            return;
        }

        let modalContent = '<h3>🎼 Practice Session</h3>';
        modalContent += '<p>Choose what to practice:</p>';

        this.character.music.instruments.forEach((instrument, index) => {
            modalContent += `<button onclick="game.practiceInstrument(${index})" style="margin: 5px; padding: 10px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Practice ${instrument.name} (Skill: ${instrument.skill})</button>`;
        });

        modalContent += '<button onclick="game.showMusicMenu()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Back</button>';

        this.showModal(modalContent);
    }

    practiceInstrument(index) {
        const instrument = this.character.music.instruments[index];
        const skillGain = Math.floor(Math.random() * 12) + 3;
        const musicSkillGain = Math.floor(Math.random() * 5) + 2;
        
        instrument.skill = Math.min(100, instrument.skill + skillGain);
        this.character.music.musicSkill = Math.min(100, this.character.music.musicSkill + musicSkillGain);
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 8);
        
        this.showNotification(`${instrument.name} practice complete! Skill +${skillGain}, Music Skill +${musicSkillGain}`, 'success');
        this.showMusicMenu();
        this.updateGameDisplay();
    }

    performMusic() {
        if (this.character.music.instruments.length === 0) {
            this.showNotification('You need to learn an instrument first!', 'error');
            return;
        }

        const bestInstrument = this.character.music.instruments.reduce((best, current) => 
            current.skill > best.skill ? current : best
        );

        if (bestInstrument.skill < 20) {
            this.showNotification('You need more practice before performing! (Skill 20+ required)', 'error');
            return;
        }

        const performanceQuality = bestInstrument.skill + this.character.music.musicSkill * 0.5 + Math.floor(Math.random() * 30);
        const audienceSize = Math.floor(Math.random() * 200) + 50;
        const earnings = Math.floor(performanceQuality * audienceSize * 0.5);
        const fansGained = Math.floor(performanceQuality * 2) + Math.floor(Math.random() * 20);
        
        this.character.money += earnings;
        this.character.music.performances += 1;
        this.character.music.fanbase += fansGained;
        this.character.fame = Math.min(100, this.character.fame + Math.floor(fansGained / 10));
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 20);
        
        // Skill improvement from performing
        bestInstrument.skill = Math.min(100, bestInstrument.skill + Math.floor(Math.random() * 3) + 1);
        this.character.music.musicSkill = Math.min(100, this.character.music.musicSkill + Math.floor(Math.random() * 2) + 1);
        
        this.showNotification(`Great performance with ${bestInstrument.name}! Earned $${earnings.toLocaleString()}, gained ${fansGained} fans!`, 'success');
        this.showMusicMenu();
        this.updateGameDisplay();
    }

    recordAlbum() {
        if (this.character.music.musicSkill < 40) {
            this.showNotification('You need more musical skill to record an album! (Skill 40+ required)', 'error');
            return;
        }

        if (this.character.money < 5000) {
            this.showNotification('Recording an album costs $5,000!', 'error');
            return;
        }

        const albumNames = [
            'First Steps', 'Rising Star', 'Midnight Sessions', 'Electric Dreams', 'Acoustic Soul',
            'Urban Rhythms', 'Classical Fusion', 'Rock Revolution', 'Jazz Journey', 'Pop Perfection'
        ];

        const albumName = albumNames[Math.floor(Math.random() * albumNames.length)] + ` ${this.character.music.albums.length + 1}`;
        const recordingCost = 5000;
        
        this.character.money -= recordingCost;
        
        const albumQuality = this.character.music.musicSkill + Math.floor(Math.random() * 30);
        const salesMultiplier = Math.max(1, this.character.music.fanbase / 1000);
        const albumSales = Math.floor(albumQuality * salesMultiplier * (Math.random() * 2 + 1));
        const revenue = albumSales * (Math.random() * 15 + 5); // $5-20 per album
        
        const newAlbum = {
            name: albumName,
            quality: albumQuality,
            sales: albumSales,
            revenue: Math.floor(revenue)
        };
        
        this.character.music.albums.push(newAlbum);
        this.character.money += Math.floor(revenue);
        
        const fansGained = Math.floor(albumSales / 10) + Math.floor(Math.random() * 100);
        this.character.music.fanbase += fansGained;
        this.character.fame = Math.min(100, this.character.fame + Math.floor(albumSales / 100));
        this.character.stats.happiness = Math.min(100, this.character.stats.happiness + 25);
        
        this.showNotification(`Album '${albumName}' released! Sold ${albumSales.toLocaleString()} copies, earned $${Math.floor(revenue).toLocaleString()}!`, 'success');
        this.showMusicMenu();
        this.updateGameDisplay();
    }
}

// Global functions for HTML onclick events
function closeAchievement() {
    const popup = document.getElementById('achievement-popup');
    if (popup) {
        popup.style.display = 'none';
    }
}

function showQuickActions() {
    if (game) {
        let modalContent = '<h3>⚡ Quick Actions</h3>';
        modalContent += '<button onclick="game.ageUp(); game.closeModal();" style="margin: 5px; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Age Up</button>';
        modalContent += '<button onclick="game.showRelationships(); game.closeModal();" style="margin: 5px; padding: 10px; background: #e91e63; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Relationships</button>';
        modalContent += '<button onclick="game.showCrimeMenu(); game.closeModal();" style="margin: 5px; padding: 10px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Crime</button>';
        modalContent += '<button onclick="game.showGambling(); game.closeModal();" style="margin: 5px; padding: 10px; background: #ff9800; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Gambling</button>';
        modalContent += '<button onclick="game.showTravel(); game.closeModal();" style="margin: 5px; padding: 10px; background: #2196f3; color: white; border: none; border-radius: 5px; cursor: pointer; display: block; width: 100%;">Travel</button>';
        modalContent += '<button onclick="game.closeModal()" style="margin: 10px 5px 5px 5px; padding: 10px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>';
        
        game.showModal(modalContent);
    }
}

// Initialize the game when the page loads
window.addEventListener('load', () => {
    window.game = new GameLifeGame();
    
    // Load saved theme preference
    const savedTheme = localStorage.getItem('bitlife-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        document.getElementById('theme-toggle').textContent = '☀️';
    }
});

// Theme toggle function
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('bitlife-theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('bitlife-theme', 'light');
    }
}