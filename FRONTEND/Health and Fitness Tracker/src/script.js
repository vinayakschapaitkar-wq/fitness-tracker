// Global state management
let userProfile = {
    email: '',
    gender: '',
    age: '',
    height: '',
    weight: '',
    currentMood: '',
    dailyStats: {
        steps: 8547,
        calories: 320,
        distance: 5.2,
        workouts: 2
    }
};

// Mood recommendations based on feelings
const moodRecommendations = {
    amazing: { 
        text: "You're feeling amazing! Perfect time for a high-intensity workout to match your energy!", 
        intensity: "high",
        color: "bg-green-50 border-green-200 text-green-800"
    },
    happy: { 
        text: "Great mood for a balanced workout. Try some cardio mixed with strength training!", 
        intensity: "medium",
        color: "bg-blue-50 border-blue-200 text-blue-800"
    },
    good: { 
        text: "Feeling good! A moderate workout would be perfect to maintain your positive energy.", 
        intensity: "medium",
        color: "bg-purple-50 border-purple-200 text-purple-800"
    },
    okay: { 
        text: "Take it easy today. Light stretching or a gentle walk might help improve your mood.", 
        intensity: "low",
        color: "bg-yellow-50 border-yellow-200 text-yellow-800"
    },
    tired: { 
        text: "You seem tired. Consider some gentle yoga or meditation to help restore your energy.", 
        intensity: "low",
        color: "bg-gray-50 border-gray-200 text-gray-800"
    },
    stressed: { 
        text: "Stress relief time! Try some yoga or a moderate cardio session to clear your mind.", 
        intensity: "medium",
        color: "bg-orange-50 border-orange-200 text-orange-800"
    },
    sad: { 
        text: "Gentle movement can help lift your spirits. Try a light walk or some calming yoga.", 
        intensity: "low",
        color: "bg-indigo-50 border-indigo-200 text-indigo-800"
    },
    angry: { 
        text: "Channel that energy! A high-intensity workout like boxing or running can help release tension.", 
        intensity: "high",
        color: "bg-red-50 border-red-200 text-red-800"
    }
};

// Page initialization functions
function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    const signUpBtn = document.getElementById('signUpBtn');

    // Gender selection
    const genderOptions = document.querySelectorAll('.gender-option');
    genderOptions.forEach(option => {
        option.addEventListener('click', () => {
            genderOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            userProfile.gender = option.dataset.gender;
            validateLoginForm();
        });
    });

    // Input validation
    const inputs = ['age', 'height', 'weight', 'email', 'password'];
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', validateLoginForm);
        }
    });

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (signUpBtn) {
        signUpBtn.addEventListener('click', handleSignUp);
    }

    // Check if user is already logged in
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
        window.location.href = 'app.html';
    }

    function validateLoginForm() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const age = document.getElementById('age').value;
        const height = document.getElementById('height').value;
        const weight = document.getElementById('weight').value;
        const signInBtn = document.getElementById('signInBtn');

        const isValid = email && password && userProfile.gender && 
                       age && parseInt(age) >= 13 && parseInt(age) <= 100 &&
                       height && parseInt(height) >= 100 && parseInt(height) <= 250 &&
                       weight && parseFloat(weight) >= 30 && parseFloat(weight) <= 300;

        if (signInBtn) {
            signInBtn.disabled = !isValid;
            signInBtn.style.opacity = isValid ? '1' : '0.5';
        }
    }
}

function initSetupPage() {
    let currentStep = 1;
    const totalSteps = 4;
    
    const nextBtn = document.getElementById('nextBtn');
    const backBtn = document.getElementById('backBtn');
    const progressBar = document.getElementById('progressBar');
    const currentStepElement = document.getElementById('currentStep');

    // Gender selection
    const genderOptions = document.querySelectorAll('.gender-option');
    genderOptions.forEach(option => {
        option.addEventListener('click', () => {
            genderOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            userProfile.gender = option.dataset.gender;
            validateStep(currentStep);
        });
    });

    // Age input
    const ageInput = document.getElementById('age');
    if (ageInput) {
        ageInput.addEventListener('input', () => {
            userProfile.age = ageInput.value;
            validateStep(currentStep);
        });
    }

    // Height input
    const heightInput = document.getElementById('height');
    if (heightInput) {
        heightInput.addEventListener('input', () => {
            userProfile.height = heightInput.value;
            validateStep(currentStep);
        });
    }

    // Weight input
    const weightInput = document.getElementById('weight');
    if (weightInput) {
        weightInput.addEventListener('input', () => {
            userProfile.weight = weightInput.value;
            validateStep(currentStep);
        });
    }

    // Navigation buttons
    nextBtn.addEventListener('click', () => {
        if (currentStep < totalSteps) {
            currentStep++;
            updateStep(currentStep);
        } else {
            completeSetup();
        }
    });

    backBtn.addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            updateStep(currentStep);
        }
    });

    function updateStep(step) {
        // Hide all steps
        document.querySelectorAll('.setup-step').forEach(stepEl => {
            stepEl.classList.remove('active');
        });

        // Show current step
        document.getElementById(`step${step}`).classList.add('active');

        // Update progress bar
        const progress = (step / totalSteps) * 100;
        progressBar.style.width = `${progress}%`;
        currentStepElement.textContent = step;

        // Update buttons
        backBtn.disabled = step === 1;
        
        if (step === totalSteps) {
            nextBtn.textContent = 'Complete';
        } else {
            nextBtn.textContent = 'Next';
        }

        validateStep(step);
    }

    function validateStep(step) {
        let isValid = false;

        switch(step) {
            case 1:
                isValid = userProfile.gender !== '';
                break;
            case 2:
                isValid = userProfile.age !== '' && parseInt(userProfile.age) >= 13 && parseInt(userProfile.age) <= 100;
                break;
            case 3:
                isValid = userProfile.height !== '' && parseInt(userProfile.height) >= 100 && parseInt(userProfile.height) <= 250;
                break;
            case 4:
                isValid = userProfile.weight !== '' && parseFloat(userProfile.weight) >= 30 && parseFloat(userProfile.weight) <= 300;
                break;
        }

        nextBtn.disabled = !isValid;
    }

    function completeSetup() {
        // Save profile to localStorage
        localStorage.setItem('userProfile', JSON.stringify(userProfile));
        
        // Show success animation
        nextBtn.classList.add('success-animation');
        nextBtn.textContent = 'Welcome!';
        
        setTimeout(() => {
            window.location.href = 'app.html';
        }, 1500);
    }

    // Check if user already completed setup
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
        window.location.href = 'app.html';
    }
}

function initMainApp() {
    // Load user profile
    const savedProfile = localStorage.getItem('userProfile');
    if (!savedProfile) {
        window.location.href = 'index.html';
        return;
    }

    userProfile = { ...userProfile, ...JSON.parse(savedProfile) };
    updateProfileDisplay();

    // Initialize navigation
    initNavigation();
    
    // Initialize mood tracker
    initMoodTracker();
    
    // Quick actions removed - users can access activities via navigation
    
    // Initialize activity selections
    initActivitySelections();
    
    // Initialize logout
    initLogout();
    
    // Update stats display
    updateStatsDisplay();
    
    // Set default tab
    showTab('home');
}

// Navigation functionality
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;
            showTab(tabName);
            
            // Update active nav button
            navButtons.forEach(navBtn => navBtn.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function showTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    const targetTab = document.getElementById(`${tabName}Tab`);
    if (targetTab) {
        targetTab.classList.add('active');
        targetTab.classList.add('fade-in-up');
    }
}

// Mood tracker functionality
function initMoodTracker() {
    const moodOptions = document.querySelectorAll('.mood-option');
    const moodRecommendation = document.getElementById('moodRecommendation');
    
    moodOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove previous selection
            moodOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add selection to clicked option
            option.classList.add('selected');
            
            const mood = option.dataset.mood;
            userProfile.currentMood = mood;
            
            // Show recommendation
            const recommendation = moodRecommendations[mood];
            if (recommendation) {
                moodRecommendation.className = `mt-4 p-3 rounded-xl ${recommendation.color}`;
                moodRecommendation.querySelector('p').textContent = recommendation.text;
                moodRecommendation.classList.remove('hidden');
                moodRecommendation.classList.add('show');
            }
            
            // Save to localStorage
            localStorage.setItem('userProfile', JSON.stringify(userProfile));
        });
    });
}

// Remove quick actions functionality - no longer needed

// Activity selections functionality
function initActivitySelections() {
    // Workout level selections
    const workoutLevels = document.querySelectorAll('.workout-level');
    workoutLevels.forEach(level => {
        level.addEventListener('click', () => {
            const levelType = level.dataset.level;
            showWorkoutModal(levelType);
        });
    });
    
    // Yoga category selections
    const yogaCategories = document.querySelectorAll('.yoga-category');
    yogaCategories.forEach(category => {
        category.addEventListener('click', () => {
            const categoryType = category.dataset.category;
            showYogaModal(categoryType);
        });
    });
}

// Logout functionality
function initLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('userProfile');
                window.location.href = 'index.html';
            }
        });
    }
}

// Update functions
function updateProfileDisplay() {
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    
    if (profileName && userProfile.email) {
        profileName.textContent = userProfile.email.split('@')[0];
    }
    
    if (profileEmail && userProfile.email) {
        profileEmail.textContent = userProfile.email;
    }
}

function updateStatsDisplay() {
    const stepsCount = document.getElementById('stepsCount');
    const caloriesCount = document.getElementById('caloriesCount');
    const distanceCount = document.getElementById('distanceCount');
    const workoutsCount = document.getElementById('workoutsCount');
    
    if (stepsCount) stepsCount.textContent = userProfile.dailyStats.steps.toLocaleString();
    if (caloriesCount) caloriesCount.textContent = userProfile.dailyStats.calories;
    if (distanceCount) distanceCount.textContent = userProfile.dailyStats.distance;
    if (workoutsCount) workoutsCount.textContent = userProfile.dailyStats.workouts;
}

function updateActiveNavButton(tabName) {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        }
    });
}

// Modal functions
function showWorkoutModal(level) {
    const workoutTypes = {
        beginner: [
            'Basic Push-ups (3 sets of 10)',
            'Bodyweight Squats (3 sets of 15)',
            'Plank Hold (30 seconds)',
            'Walking (20 minutes)',
            'Basic Stretching (10 minutes)'
        ],
        intermediate: [
            'Push-ups (3 sets of 20)',
            'Jump Squats (3 sets of 15)',
            'Plank Hold (1 minute)',
            'Burpees (3 sets of 10)',
            'Mountain Climbers (3 sets of 20)'
        ],
        advanced: [
            'Diamond Push-ups (4 sets of 15)',
            'Pistol Squats (3 sets of 8)',
            'Plank Hold (2 minutes)',
            'Burpee Tuck Jumps (4 sets of 12)',
            'High-Intensity Intervals (20 minutes)'
        ]
    };
    
    const exercises = workoutTypes[level] || workoutTypes.beginner;
    
    alert(`${level.toUpperCase()} WORKOUT:\n\n${exercises.join('\n')}\n\nGood luck with your workout! 💪`);
}

function showYogaModal(category) {
    const yogaTypes = {
        kids: [
            'Animal Poses (Cat, Dog, Snake)',
            'Story-based Yoga (5 min)',
            'Breathing Games',
            'Simple Balance Poses',
            'Fun Relaxation'
        ],
        teens: [
            'Sun Salutation (3 rounds)',
            'Warrior Poses',
            'Hip Openers',
            'Stress Relief Sequence',
            'Mindfulness Meditation (5 min)'
        ],
        adults: [
            'Vinyasa Flow (20 min)',
            'Core Strengthening',
            'Deep Stretching',
            'Balance Challenges',
            'Relaxation & Meditation (10 min)'
        ],
        seniors: [
            'Gentle Chair Yoga',
            'Joint Mobility',
            'Balance & Stability',
            'Gentle Stretching',
            'Breathing Exercises'
        ]
    };
    
    const poses = yogaTypes[category] || yogaTypes.adults;
    
    alert(`${category.toUpperCase()} YOGA SESSION:\n\n${poses.join('\n')}\n\nEnjoy your practice! 🧘‍♀️`);
}

// Form handlers
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const age = document.getElementById('age').value;
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;
    
    if (email && password && userProfile.gender && age && height && weight) {
        // Update user profile with all data
        userProfile.email = email;
        userProfile.age = age;
        userProfile.height = height;
        userProfile.weight = weight;
        
        // Simulate login process
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.textContent = 'Creating Your Profile...';
        submitBtn.classList.add('loading');
        
        setTimeout(() => {
            // Save complete profile and go directly to main app
            localStorage.setItem('userProfile', JSON.stringify(userProfile));
            window.location.href = 'app.html';
        }, 2000);
    }
}

function handleSignUp() {
    alert('Sign up functionality would redirect to registration form.\n\nFor demo purposes, just use the login form above! 😊');
}

// Utility functions
function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        element.textContent = Math.floor(current);
        
        if (current >= end) {
            element.textContent = end;
            clearInterval(timer);
        }
    }, 16);
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize app based on current page
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initLoginPage();
            break;
        case 'setup.html':
            initSetupPage();
            break;
        case 'app.html':
            initMainApp();
            break;
        default:
            // Default to login page
            initLoginPage();
            break;
    }
});

// Handle browser back/forward buttons
window.addEventListener('popstate', () => {
    location.reload();
});

// Handle online/offline status
window.addEventListener('online', () => {
    showNotification('Back online! 🌐', 'success');
});

window.addEventListener('offline', () => {
    showNotification('You are offline 📱', 'warning');
});

// Auto-save user data periodically
setInterval(() => {
    if (userProfile.email) {
        localStorage.setItem('userProfile', JSON.stringify(userProfile));
    }
}, 30000); // Save every 30 seconds