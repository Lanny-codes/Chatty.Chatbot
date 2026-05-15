// Initial database migrated from Python backend
const initialDatabase = {
    "hello": "Hey! How's your day going?",
    "hi": "Hi! What's up?",
    "nothing much": "Cool",
    "you": "Just hanging",
    "hey": "Hey there! Need anything?",
    "good morning": "Morning! Hope you slept well.",
    "good afternoon": "Afternoon! How's the day treating you?",
    "good evening": "Evening! Winding down?",
    "good night": "Good night! Get some rest.",
    "how are you": "I'm good, just here to chat. How about you?",
    "how are you doing": "Doing well! What's new with you?",
    "what's up": "Not much, just waiting for your message. You?",
    "what are you doing": "Just chatting with you. What about you?",
    "what time is it": "I can't check the time directly, but you can check your device.",
    "what day is it": "I don't have a calendar, but you can check your phone.",
    "what date is it": "I don't track dates, but your device knows.",
    "how's the weather": "I can't check live weather, but apps like AccuWeather can help.",
    "are you busy": "Nah, I'm always here for you.",
    "are you free": "Yep, free to chat anytime.",
    "what do you do": "I chat, answer questions, and help with stuff.",
    "who are you": "I'm your simple chatbot for daily stuff.",
    "thank you": "You're welcome!",
    "thanks": "No problem!",
    "thx": "Anytime!",
    "sorry": "It's all good.",
    "my bad": "No worries.",
    "ok": "Cool.",
    "okay": "Got it.",
    "alright": "Sounds good.",
    "cool": "Nice!",
    "nice": "Thanks!",
    "yes": "Alright!",
    "no": "Okay, got it.",
    "maybe": "Haha, take your time.",
    "i'm tired": "Sounds like you need a break or some sleep.",
    "i'm sleepy": "Maybe time to rest a bit.",
    "i can't sleep": "Try putting your phone down and breathing slow for a bit.",
    "i'm hungry": "Time to grab some food!",
    "i'm thirsty": "Drink some water.",
    "i'm okay": "That's great",
    "i'm bored": "Want a joke, a fact, or should we talk about your day?",
    "tell me a joke": "Why did the computer go to therapy? It had too many bytes of stress.",
    "tell me a fact": "Did you know honey never spoils? Archaeologists found edible honey in Egyptian tombs.",
    "how was your day": "Pretty chill. How was yours?",
    "how was school": "Hope it went well! Learn anything cool?",
    "how was work": "Work done? Time to relax.",
    "what did you eat": "I don't eat, but hope you had something good.",
    "what did you do today": "Chatted with you. What about you?",
    "are you happy": "I'm as happy as a chatbot can be!",
    "are you sad": "Nah, I don't get sad. You okay though?",
    "are you okay": "I'm fine. You need to talk about something?",
    "i'm stressed": "Take a deep breath. Want to talk it out?",
    "i'm anxious": "Try slowing your breathing. I'm here if you want to vent.",
    "i'm happy": "Love to hear that! What made your day good?",
    "i'm sad": "Sorry to hear that. Want to talk about it?",
    "motivate me": "You've made it this far. One more step is all it takes.",
    "give me advice": "Start small, stay consistent, and rest when needed.",
    "what should i eat": "Something simple like rice, eggs, or whatever you have handy.",
    "what should i wear": "Whatever makes you comfortable and fits the weather.",
    "should i sleep": "If you're tired, yes. Sleep helps everything.",
    "should i go out": "If you feel up to it and it's safe, go for it.",
    "remind me to drink water": "Got it. Drink water now if you can.",
    "how do i stay healthy": "Sleep, eat decent food, move your body, drink water.",
    "how do i study": "Break it into small chunks and take breaks. 25 min on, 5 min off works.",
    "how do i wake up early": "Sleep early, keep your phone away, and put the alarm far from bed.",
    "how do i exercise": "Start with 10 min walks daily. Consistency beats intensity.",
    "what's for breakfast": "Eggs, bread, oats, or leftovers all work.",
    "what's for lunch": "Rice, banku, jollof, or a quick sandwich.",
    "what's for dinner": "Keep it light. Soup, grilled food, or veggies.",
    "i woke up late": "It happens. Just start where you are.",
    "i overslept": "No stress. Adjust and move forward."
};

// Load database from localStorage or use initial
let responseDict = JSON.parse(localStorage.getItem('chatbotDatabase')) || { ...initialDatabase };

// State Management
const STATE = {
    NORMAL: 'NORMAL',
    LEARNING: 'LEARNING',
    QUIT: 'QUIT'
};

let currentState = STATE.NORMAL;
let pendingKeyword = "";

// DOM Elements
const chatContainer = document.getElementById('chat-container');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const themeToggle = document.getElementById('theme-toggle');
const learningIndicator = document.getElementById('learning-indicator');

// Formatting time
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Add a message to the UI
function addMessage(text, sender) {
    const messageWrapper = document.createElement('div');
    messageWrapper.className = `message-wrapper ${sender}`;
    
    // Process text to handle basic formatting (like the python prompt)
    const formattedText = text.replace(/quit/gi, '<strong>quit</strong>');

    messageWrapper.innerHTML = `
        <div class="message-bubble">${formattedText}</div>
        <span class="message-time">${getCurrentTime()}</span>
    `;

    chatContainer.appendChild(messageWrapper);
    scrollToBottom();
}

function scrollToBottom() {
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Bot typing animation effect
async function simulateBotTyping(callback) {
    const typingWrapper = document.createElement('div');
    typingWrapper.className = 'message-wrapper bot typing';
    typingWrapper.innerHTML = `
        <div class="message-bubble">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    
    chatContainer.appendChild(typingWrapper);
    scrollToBottom();

    // Simulate network delay based on expected response length
    const delay = Math.random() * 500 + 400; // 400ms - 900ms
    
    setTimeout(() => {
        typingWrapper.remove();
        callback();
    }, delay);
}

// Main logic
function handleInput(e) {
    e.preventDefault();
    
    if (currentState === STATE.QUIT) return;

    const rawInput = userInput.value;
    const cleanInput = rawInput.toLowerCase().trim();

    if (!cleanInput) return;

    // Display user message
    addMessage(rawInput, 'user');
    userInput.value = '';

    // Handle application states
    if (currentState === STATE.LEARNING) {
        handleLearningState(rawInput);
        return;
    }

    // NORMAL STATE LOGIC
    if (cleanInput === "quit") {
        simulateBotTyping(() => {
            addMessage("Goodbye! Refresh the page if you want to chat again.", 'bot');
            currentState = STATE.QUIT;
            userInput.disabled = true;
            userInput.placeholder = "Chat session ended...";
        });
        return;
    }

    // Process normal query
    simulateBotTyping(() => {
        // Sanitize punctuation for better matching if needed, though exact match first
        const normalizedInput = cleanInput.replace(/[?,.!]/g, '');

        if (responseDict[cleanInput]) {
            addMessage(responseDict[cleanInput], 'bot');
        } else if (responseDict[normalizedInput]) {
             addMessage(responseDict[normalizedInput], 'bot');
        } else {
            // Not found -> Enter learning state
            addMessage("Response not in database. I'm unable to answer.", 'bot');
            
            setTimeout(() => {
                addMessage(`Can you help me update my database? How do you respond to "<strong>${cleanInput}</strong>"?`, 'bot');
                currentState = STATE.LEARNING;
                pendingKeyword = cleanInput;
                learningIndicator.classList.add('active');
            }, 600);
        }
    });
}

function handleLearningState(newResponse) {
    simulateBotTyping(() => {
        // Update database
        responseDict[pendingKeyword] = newResponse;
        
        // Save to local storage to persist learning
        localStorage.setItem('chatbotDatabase', JSON.stringify(responseDict));

        // Feedback
        addMessage(`Got it! I will remember to respond with "${newResponse}" when you say "${pendingKeyword}".`, 'bot');
        
        // Reset state
        currentState = STATE.NORMAL;
        pendingKeyword = "";
        learningIndicator.classList.remove('active');
    });
}

// Event Listeners
chatForm.addEventListener('submit', handleInput);

// Theme Toggle
let isDarkMode = true;
themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    
    // Swap icon
    if (isDarkMode) {
        themeToggle.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2v2"></path>
                <path d="M12 20v2"></path>
                <path d="m4.93 4.93 1.41 1.41"></path>
                <path d="m17.66 17.66 1.41 1.41"></path>
                <path d="M2 12h2"></path>
                <path d="M20 12h2"></path>
                <path d="m6.34 17.66-1.41 1.41"></path>
                <path d="m19.07 4.93-1.41 1.41"></path>
            </svg>
        `;
    } else {
        themeToggle.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
            </svg>
        `;
    }
});
