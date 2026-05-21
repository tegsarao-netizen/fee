// CORE TRAINING RESOURCES
const library = {
    alphabet: "abcdefghijklmnopqrstuvwxyz abcdefghijklmnopqrstuvwxyz",
    number: "102938 4756 12345 67890 9876 54321 001122",
    symbol: "!@#$%^&*() _+-=[]{}|;':\",./<>?",
    sentence: [
        "The quick brown fox jumps over the lazy dog.",
        "Precision execution systems isolate core cadence metrics systematically.",
        "Structural diagnostic pathways indicate stable muscle memory integration vectors.",
        "Refine layout processing parameters continuously to clear structural barriers."
    ]
};

// HIGH REPETITION SPATIAL LAYOUT COMBINATIONS ENGINE
const drillLibrary = {
    homeRow: {
        guide: "Focus: Home row positional reinforcement. Keep Left Index on F, Right Index on J. Hover wrists.",
        keys: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l']
    },
    topRow: {
        guide: "Focus: Vertical index extensions onto the upper tier. Reset safely back to home-row coordinates after every strike.",
        keys: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']
    },
    bottomRow: {
        guide: "Focus: Downward flexion metrics. Keep muscle movements intentional and avoid absolute finger dropping.",
        keys: ['z', 'x', 'c', 'v', 'b', 'n', 'm']
    },
    fullMix: {
        guide: "Focus: Comprehensive spatial matrix coordination. Absolute layout navigation coverage.",
        keys: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
    }
};

// BIOMECHANICAL MAP FOR VIRTUAL KEYBOARD HIGHLIGHTING & FINGER RENDERING
const keyFingerMap = {
    'q': 'L5', 'a': 'L5', 'z': 'L5',
    'w': 'L4', 's': 'L4', 'x': 'L4',
    'e': 'L3', 'd': 'L3', 'c': 'L3',
    'r': 'L2', 'f': 'L2', 'v': 'L2',
    't': 'L2', 'g': 'L2', 'b': 'L2',
    'y': 'R2', 'h': 'R2', 'n': 'R2',
    'u': 'R2', 'j': 'R2', 'm': 'R2',
    'i': 'R3', 'k': 'R3',
    'o': 'R4', 'l': 'R4',
    'p': 'R5',
    ' ': 'R1' 
};

// MULTI-CATEGORY DATABASES
// MULTI-CATEGORY DATABASES
const textDatabaseRegistry = [
    { title: "Standard Evaluation Metric Vector", category: "Academic Focus", text: "The primary evaluation method determines stability metrics across predictable string intervals." },
    { title: "High School Lexical Assembly", category: "Academic Focus", text: "Education frameworks demand adaptive key typing proficiencies for advanced technical research compilation." },
    { title: "University Science Dissertation Draft", category: "Academic Focus", text: "The quantum chemical alignment configurations demonstrated noticeable anomalies when subject to baseline measurements." },
    { title: "Data Alpha-Numeric Sorting Column A", category: "Technical Matrix", text: "ID_7729X-0988-TYP1 Alpha: 992.11 Delta: 443.090 Batch: 8872 Sigma: true." },
    { title: "Cobol Data Field Record Arrays", category: "Technical Matrix", text: "PERFORM 300-PROCESS-DATA-FIELDS UNTIL RECORD-COUNT EQUAL TO MAX-ARRAYS-LIMIT." },
    { title: "SQL Transaction Query String", category: "Technical Matrix", text: "SELECT users.id, profile.metrics FROM users INNER JOIN profile ON users.id = profile.user_id WHERE profile.wpm > 90;" },
    { title: "Pride and Prejudice (Jane Austen)", category: "Literature / Novels", text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife." },
    { title: "The Great Gatsby (F. Scott Fitzgerald)", category: "Literature / Novels", text: "In my younger and more vulnerable years my father gave me some advice that I have been turning over in my mind ever since." },
    { title: "Moby Dick (Herman Melville)", category: "Literature / Novels", text: "Call me Ishmael. Some years ago, never mind how long precisely, having little or no money in my purse, and nothing particular to interest me on shore." },
    { title: "Frankenstein (Mary Shelley)", category: "Literature / Novels", text: "I busied myself to think of a story, a story to rival those which had excited us to this task. One which would speak to the mysterious fears of our nature." },
    { title: "The Adventures of Sherlock Holmes (Arthur Conan Doyle)", category: "Literature / Novels", text: "To Sherlock Holmes she is always the woman. I have seldom heard him mention her under any other name. In his eyes she eclipses and predominates the whole of her sex." },
    { title: "The Time Machine (H.G. Wells)", category: "Literature / Novels", text: "The Time Traveller was expounding a recondite matter to us. His grey eyes shone and twinkled, and his usually pale face was flushed and animated." }
];

const gameLibrary = [
    "quantum", "baseline", "encryption", "firewall", "protocols", 
    "synchronizing", "algorithmic", "network", "asynchronous", 
    "infrastructure", "telemetry", "calibration", "hardware", "specifications"
];

// OPERATIONAL ENGINE VARIABLES
let currentMode = 'sentence';
let isPlaying = false;
let gameActive = false;
let isDrilling = false;
let extremeEnduranceActive = false;
let testTimeDuration = 60;
let timer, gameInterval, startTime;
let wpmHistory = [45, 52, 58, 61, 65];

// GAME CONSTANTS
let gameVelocityMultiplier = 1.3; 
let baseSpawnVelocity = 6500; 
let gameScore = 0;
let activeLessonMode = 'homeRow';
let selectedVoiceRate = 0.75;
let generatedPracticeText = "";

// TRACKING REGISTRY FOR COMMERCIAL ENFORCEMENT MATRIX
let hasActiveSubscription = false;
let usageCounters = { test: 0, practice: 0, game: 0 };

window.onload = function() {
    renderRepositoryItems(textDatabaseRegistry);
    updateGameVelocitySlider(6500);
    loadLesson('homeRow', null);
    if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
    }
};

// EVALUATE COMMERCIAL LIMITS RECURSIVELY BEFORE EACH CRITICAL INITIALIZATION
function isCommercialLimitExceeded(type) {
    if (hasActiveSubscription) return false;
    if (type === 'test' && usageCounters.test >= 3) return true;
    if (type === 'practice' && usageCounters.practice >= 2) return true;
    if (type === 'game' && usageCounters.game >= 2) return true;
    return false;
}

function triggerPaywallLockout() {
    document.getElementById('paywallModal').style.display = 'flex';
}

function redirectPaywallToSignup() {
    document.getElementById('paywallModal').style.display = 'none';
    showSection('register');
}

// SECTION NAVIGATION CONTROLLER WITH VALIDATION ESCAPES
function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const targetedSection = document.getElementById(id);
    if(targetedSection) {
        targetedSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    abortTestSession();
    stopGameSystem();
    clearVisualHighlights();
    isDrilling = false;

    if(id === 'stats') {
        updateChart();
    }
}

function scrollToContent() {
    document.getElementById('main-dashboard-content').scrollIntoView({ behavior: 'smooth' });
}

function setTheme(t) {
    document.body.className = "theme-" + t;
}

// ALGORITHMIC ADAPTIVE GENERATOR FOR KINETIC TRAINING DRILLS
function generateDynamicSequences(pool) {
    let resultBlocks = [];
    for (let b = 0; b < 4; b++) {
        let block = "";
        for (let i = 0; i < 4; i++) {
            block += pool[Math.floor(Math.random() * pool.length)];
        }
        resultBlocks.push(block);
    }
    return resultBlocks.join(" ");
}

function loadLesson(type, btnElement) {
    activeLessonMode = type;
    document.querySelectorAll('.lesson-tab').forEach(b => b.classList.remove('active'));
    if(btnElement) btnElement.classList.add('active');
    
    document.getElementById('fingerGuideText').innerHTML = drillLibrary[type].guide;
    
    // Algorithmic string delivery mapping
    generatedPracticeText = generateDynamicSequences(drillLibrary[type].keys);
    
    document.getElementById('practiceDisplay').innerText = generatedPracticeText;
    document.getElementById('practiceInput').value = "";
    document.getElementById('practiceInput').disabled = true;
    isDrilling = false;
    clearVisualHighlights();
}

function startPracticeSession() {
    if (isCommercialLimitExceeded('practice')) {
        triggerPaywallLockout();
        return;
    }
    
    usageCounters.practice++;
    isDrilling = true;
    
    document.getElementById('practiceDisplay').innerText = generatedPracticeText;
    const input = document.getElementById('practiceInput');
    input.disabled = false;
    input.value = "";
    input.focus();
    
    evaluateNextExpectedKey(0);
}

// WORKSPACE HARDWARE SIMULATOR RENDERING PATHWAYS
function clearVisualHighlights() {
    document.querySelectorAll('.virtual-keyboard .key').forEach(k => k.classList.remove('active-strike', 'expected-strike'));
    document.querySelectorAll('.biomechanical-hands .finger').forEach(f => f.classList.remove('finger-highlight'));
}

function evaluateNextExpectedKey(currentIndex) {
    clearVisualHighlights();
    if (!isDrilling) return;
    
    if (currentIndex >= generatedPracticeText.length) return;
    
    let expectedChar = generatedPracticeText[currentIndex].toLowerCase();
    let keyId = expectedChar === ' ' ? 'key-space' : 'key-' + expectedChar;
    
    const targetedKeyElement = document.getElementById(keyId);
    if (targetedKeyElement) {
        targetedKeyElement.classList.add('expected-strike');
    }
    
    let fingerMappingId = keyFingerMap[expectedChar];
    if (fingerMappingId) {
        const targetedFingerElement = document.getElementById('fin-' + fingerMappingId);
        if (targetedFingerElement) {
            targetedFingerElement.classList.add('finger-highlight');
        }
    }
}

document.getElementById('practiceInput').addEventListener('input', (e) => {
    if(!isDrilling) return;
    const val = e.target.value;
    const target = generatedPracticeText;
    const display = document.getElementById('practiceDisplay');
    
    display.innerHTML = "";
    target.split("").forEach((char, i) => {
        let span = document.createElement('span');
        if(i < val.length) {
            span.className = (char === val[i]) ? "correct" : "incorrect";
        }
        span.innerText = char;
        display.appendChild(span);
    });

    // Animate typed feedback loops immediately onto hardware arrays
    if (val.length > 0) {
        let typedChar = val[val.length - 1].toLowerCase();
        let typedKeyId = typedChar === ' ' ? 'key-space' : 'key-' + typedChar;
        const keyNode = document.getElementById(typedKeyId);
        if (keyNode) {
            keyNode.classList.add('active-strike');
            setTimeout(() => keyNode.classList.remove('active-strike'), 150);
        }
    }

    if(val === target) {
        isDrilling = false;
        clearVisualHighlights();
        document.getElementById('practiceInput').disabled = true;
        alert("Dynamic micro-sequence matched. Neural synchronization complete.");
        loadLesson(activeLessonMode, null); // Refresh with a new random array
    } else {
        evaluateNextExpectedKey(val.length);
    }
});

// CORE ASSESSMENT AND CHALLENGE LOGIC
function prepareMode(m) {
    currentMode = m;
    extremeEnduranceActive = false;
    testTimeDuration = 60;
    document.getElementById('activeModeDisplay').innerText = "Standard System Corpus (" + m.toUpperCase() + ")";
    showSection('test');
    resetTestUI();
}

function resetTestUI() {
    document.getElementById('timerDisplay').innerText = testTimeDuration;
    document.getElementById('wpm').innerText = "0";
    document.getElementById('accuracy').innerText = "0%";
    document.getElementById('textDisplay').innerText = "Press Start to engage execution timeline loop...";
    document.getElementById('typingInput').value = "";
    document.getElementById('typingInput').disabled = true;
    document.getElementById('stopTestBtn').classList.add('hidden');
    document.getElementById('startTestBtn').classList.remove('hidden');
}

function startTest() {
    if (isCommercialLimitExceeded('test')) {
        triggerPaywallLockout();
        return;
    }
    
    usageCounters.test++;
    isPlaying = true;
    document.getElementById('startTestBtn').classList.add('hidden');
    document.getElementById('stopTestBtn').classList.remove('hidden');
    
    let targetString = "";
    if (extremeEnduranceActive) {
        targetString = textDatabaseRegistry.map(item => item.text).join(" ");
    } else if (currentMode === 'custom') {
        targetString = document.getElementById('textDisplay').innerText;
    } else {
        targetString = (currentMode === 'sentence') ? library.sentence[Math.floor(Math.random() * library.sentence.length)] : library[currentMode];
    }
    
    document.getElementById('textDisplay').innerText = targetString;
    const input = document.getElementById('typingInput');
    input.disabled = false;
    input.value = "";
    input.focus();
    
    startTime = Date.now();
    
    if (document.getElementById('voiceToggle').checked) {
        speakTextUKAccent(targetString);
    }
    
    clearInterval(timer);
    let timeLeft = testTimeDuration;
    document.getElementById('timerDisplay').innerText = timeLeft;
    
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('timerDisplay').innerText = timeLeft;
        if (timeLeft <= 0) finalizeTestRun();
    }, 1000);
}

function abortTestSession() {
    clearInterval(timer);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    isPlaying = false;
    resetTestUI();
}

// UK BRITISH DICTATION LOGIC MANAGEMENT
function speakTextUKAccent(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        
        const cleanString = text.replace(/[^\w\s]/g, " ");
        const utterance = new SpeechSynthesisUtterance(cleanString);
        const voices = window.speechSynthesis.getVoices();
        
        const ukVoice = voices.find(v => v.lang.includes('GB') || v.lang.includes('UK') || v.lang.toLowerCase().includes('united kingdom'));
        if (ukVoice) utterance.voice = ukVoice;
        
        utterance.rate = selectedVoiceRate;
        window.speechSynthesis.speak(utterance);
    }
}

function syncVoiceSpeed(val) {
    selectedVoiceRate = parseFloat(val);
    if (isPlaying && document.getElementById('voiceToggle').checked) {
        speakTextUKAccent(document.getElementById('textDisplay').innerText);
    }
}

function setPresetVoiceSpeed(val, btn) {
    document.getElementById('voiceSpeedRange').value = val;
    selectedVoiceRate = val;
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    if(btn) btn.classList.add('active');
    
    if (isPlaying && document.getElementById('voiceToggle').checked) {
        speakTextUKAccent(document.getElementById('textDisplay').innerText);
    }
}

document.getElementById('typingInput').addEventListener('input', (e) => {
    if(!isPlaying) return;
    const val = e.target.value;
    const target = document.getElementById('textDisplay').innerText;
    const display = document.getElementById('textDisplay');
    
    let correctChars = 0;
    display.innerHTML = "";
    
    target.split("").forEach((char, i) => {
        let span = document.createElement('span');
        if(i < val.length) {
            if(char === val[i]) {
                span.className = "correct";
                correctChars++;
            } else {
                span.className = "incorrect";
            }
        }
        span.innerText = char;
        display.appendChild(span);
    });

    let timePassed = (Date.now() - startTime) / 60000;
    let wpm = Math.round((val.length / 5) / timePassed) || 0;
    let accuracy = Math.round((correctChars / val.length) * 100) || 0;

    document.getElementById('wpm').innerText = wpm;
    document.getElementById('accuracy').innerText = accuracy + "%";

    if(val === target) finalizeTestRun();
});

function finalizeTestRun() {
    clearInterval(timer);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    isPlaying = false;
    document.getElementById('typingInput').disabled = true;
    
    const finalWpm = parseInt(document.getElementById('wpm').innerText);
    const finalAcc = parseInt(document.getElementById('accuracy').innerText);
    
    wpmHistory.push(finalWpm);
    wpmHistory.shift();
    
    if(finalAcc >= 80 && !extremeEnduranceActive) {
        document.getElementById('progressionModalText').innerText = `Challenge complete at ${finalWpm} WPM with ${finalAcc}% Accuracy. Ready to initialize the ultra long-form extreme baseline test configuration?`;
        document.getElementById('progressionModal').style.display = 'flex';
    } else {
        alert(`Run recorded. Final Performance Speed: ${finalWpm} WPM | Accuracy: ${finalAcc}%`);
        resetTestUI();
    }
}

function acceptEnduranceChallenge() {
    document.getElementById('progressionModal').style.display = 'none';
    extremeEnduranceActive = true;
    testTimeDuration = 180; 
    document.getElementById('activeModeDisplay').innerText = "⚠️ ADAPTIVE EXTENDED TRIAL CONFIGURATION";
    resetTestUI();
    startTest();
}

function dismissProgressionModal(action) {
    document.getElementById('progressionModal').style.display = 'none';
    resetTestUI();
    if(action === 'chart') {
        showSection('stats');
    }
}

// REPOSITORY DIALOG OVERLAYS
function openRepositoryDialog() {
    document.getElementById('repoModal').style.display = 'flex';
}

function closeRepositoryDialog() {
    document.getElementById('repoModal').style.display = 'none';
}

function renderRepositoryItems(items) {
    const container = document.getElementById('repoList');
    if(!container) return;
    container.innerHTML = '';
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'repo-item';
        div.onclick = () => selectRepositoryItem(item);
        div.innerHTML = `
            <span class="repo-item-title">${item.title}</span>
            <span class="repo-item-cat">${item.category}</span>
        `;
        container.appendChild(div);
    });
}

function filterRepositoryList() {
    const q = document.getElementById('repoSearchInput').value.toLowerCase();
    const filtered = textDatabaseRegistry.filter(item => 
        item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    );
    renderRepositoryItems(filtered);
}

function filterByCategory(cat) {
    if(cat === 'all') {
        renderRepositoryItems(textDatabaseRegistry);
        return;
    }
    const filtered = textDatabaseRegistry.filter(item => item.category.toLowerCase().includes(cat));
    renderRepositoryItems(filtered);
}

function selectRepositoryItem(item) {
    closeRepositoryDialog();
    currentMode = 'custom';
    
    // 1. Reset the UI base elements first
    resetTestUI(); 
    
    // 2. Set the custom text values so they aren't overwritten
    document.getElementById('activeModeDisplay').innerText = item.title;
    document.getElementById('textDisplay').innerText = item.text;
}

// INTERACTIVE BANNER LAB ANIMATION
function triggerLabAnimation() {
    const bars = document.querySelectorAll('.wave-container .bar');
    bars.forEach((bar, index) => {
        bar.style.animation = 'none';
        bar.offsetHeight; 
        bar.style.animation = `kineticWave 0.5s ease-in-out infinite alternate`;
        bar.style.animationDelay = `${index * 0.08}s`;
    });
    setTimeout(() => {
        bars.forEach(bar => bar.style.animation = 'none');
    }, 3000);
}

// NEURAL ORBIT MECHANICS
function changeGameTier(tier, element) {
    document.querySelectorAll('.game-mode-btn').forEach(b => b.classList.remove('active'));
    if(element) element.classList.add('active');
    
    if(tier === 'vintage') gameVelocityMultiplier = 1.4; 
    if(tier === 'stratos') gameVelocityMultiplier = 1.0; 
    if(tier === 'hyper') gameVelocityMultiplier = 0.7; 
    
    if(gameActive) startGame();
}

function updateGameVelocitySlider(val) {
    baseSpawnVelocity = parseInt(val);
    document.getElementById('gameSpeedDisplay').innerText = baseSpawnVelocity + "ms";
    if(gameActive) startGame();
}

function startGame() {
    if (isCommercialLimitExceeded('game')) {
        triggerPaywallLockout();
        return;
    }

    stopGameSystem();
    usageCounters.game++;
    gameActive = true;
    gameScore = 0;
    document.getElementById('gameScoreVal').innerText = "0";
    document.getElementById('gameInput').disabled = false;
    document.getElementById('gameInput').value = "";
    document.getElementById('gameInput').focus();
    
    document.getElementById('startGameBtn').classList.add('hidden');
    document.getElementById('stopGameBtn').classList.remove('hidden');
    
    let speedCalculated = baseSpawnVelocity * gameVelocityMultiplier;
    gameInterval = setInterval(spawnOrbitalNode, speedCalculated);
}

function stopGameSystem() {
    gameActive = false;
    clearInterval(gameInterval);
    document.getElementById('gameArena').innerHTML = '<div class="telemetry-line"></div>';
    document.getElementById('gameInput').disabled = true;
    document.getElementById('gameInput').value = "";
    document.getElementById('startGameBtn').classList.remove('hidden');
    document.getElementById('stopGameBtn').classList.add('hidden');
}

function spawnOrbitalNode() {
    if(!gameActive) return;
    const arena = document.getElementById('gameArena');
    const targetWord = gameLibrary[Math.floor(Math.random() * gameLibrary.length)];
    
    const node = document.createElement('div');
    node.className = 'falling-text';
    node.innerText = targetWord;
    node.style.left = Math.random() * 60 + 10 + "%";
    arena.appendChild(node);
    
    let durationApplied = baseSpawnVelocity * 2.2 * gameVelocityMultiplier;
    
    const anim = node.animate([
        { top: '-20px', opacity: 0 },
        { top: '20px', opacity: 1, offset: 0.1 },
        { top: '350px', opacity: 1 }
    ], {
        duration: durationApplied,
        easing: 'linear'
    });
    
    anim.onfinish = () => {
        if(node.parentNode) {
            node.remove();
            gameScore = Math.max(0, gameScore - 5);
            document.getElementById('gameScoreVal').innerText = gameScore;
        }
    };
}

document.getElementById('gameInput').addEventListener('input', (e) => {
    if(!gameActive) return;
    const val = e.target.value.toLowerCase().trim();
    
    document.querySelectorAll('.falling-text').forEach(node => {
        if(node.innerText.toLowerCase().trim() === val) {
            node.remove();
            gameScore += 10;
            document.getElementById('gameScoreVal').innerText = gameScore;
            e.target.value = "";
        }
    });
});

// EXPANDED REGISTRATION FORM MAPPING & VALIDATION
const validations = {
    regName: (v) => /^[A-Za-z\s]{3,}$/.test(v) ? "" : "Requires at least 3 alphabetic characters.",
    regUser: (v) => /^[a-z0-9_]{4,15}$/.test(v) ? "" : "Use 4-15 alphanumeric lowercase/underscore characters.",
    regEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Data communication channel link error.",
    regAge: (v) => {
        const num = parseInt(v);
        return (num >= 8 && num <= 90) ? "" : "Age entry criteria out of scope boundaries (8-90).";
    },
    regPass: (v) => v.length >= 8 ? "" : "Token length requires 8 bits minimum.",
    regPhone: (v) => /^\d{10}$/.test(v) ? "" : "Target length mismatch (10 numbers required).",
    regPlan: (v) => v !== "" ? "" : "Strict selection of commercial subscription track mandatory.",
    regPromo: (v) => true ? "" : ""
};

function validateField(id) {
    const val = document.getElementById(id).value;
    document.getElementById(id + "Error").innerText = validations[id](val);
    
    const allValid = Object.keys(validations).every(k => {
        const field = document.getElementById(k);
        return field ? validations[k](field.value) === "" : false;
    });
    document.getElementById('submitBtn').disabled = !allValid;
}

function handleFormSubmit(e) {
    e.preventDefault();
    hasActiveSubscription = true; 
    document.getElementById('formSuccess').style.display = 'block';
    setTimeout(() => {
        document.getElementById('formSuccess').style.display = 'none';
        document.getElementById('registrationForm').reset();
        document.getElementById('submitBtn').disabled = true;
        showSection('home');
    }, 1800);
}

// CHART INTEGRATION LAYER
let runtimeChart;
function updateChart() {
    const ctx = document.getElementById('statsChart').getContext('2d');
    if (runtimeChart) runtimeChart.destroy();
    runtimeChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Node Alpha', 'Node Beta', 'Node Gamma', 'Node Delta', 'Terminal Matrix'],
            datasets: [{
                label: 'Kinetic Processing Profile (WPM)',
                data: wpmHistory,
                borderColor: '#c2a679',
                backgroundColor: 'rgba(194, 166, 121, 0.1)',
                tension: 0.3,
                fill: true,
                borderWidth: 2,
                pointBackgroundColor: '#4a443c'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}