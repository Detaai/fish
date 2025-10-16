// Fish-themed website JavaScript with audio functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('🐠 Fish website loaded successfully!');
    
    // Initialize audio functionality
    initializeFishButton();
    
    // Add smooth scrolling for navigation
    initializeSmoothScrolling();
    
    // Add interactive effects
    initializeInteractiveEffects();
});

/**
 * Initialize the Fish audio button with text-to-speech functionality
 */
function initializeFishButton() {
    const fishButton = document.getElementById('fishButton');
    
    if (!fishButton) {
        console.error('Fish button not found!');
        return;
    }

    // Check if browser supports Speech Synthesis
    if (!('speechSynthesis' in window)) {
        console.warn('Speech synthesis not supported in this browser');
        fishButton.addEventListener('click', playFallbackSound);
        return;
    }

    // Add click event listener for text-to-speech
    fishButton.addEventListener('click', function() {
        speakWord('Fish');
        addButtonClickEffect(this);
    });

    // Add hover effects
    fishButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
    });

    fishButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
}

/**
 * Speak a word using the Web Speech API
 * @param {string} word - The word to speak
 */
function speakWord(word) {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    // Create a new speech utterance
    const utterance = new SpeechSynthesisUtterance(word);
    
    // Configure the speech settings
    utterance.rate = 0.8;        // Slightly slower speech
    utterance.pitch = 1.2;       // Slightly higher pitch
    utterance.volume = 1.0;      // Full volume
    utterance.lang = 'en-US';    // English language
    
    // Try to find a suitable voice
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
        // Prefer female voices for a friendlier sound
        const preferredVoice = voices.find(voice => 
            voice.lang.includes('en') && voice.name.toLowerCase().includes('female')
        ) || voices.find(voice => voice.lang.includes('en')) || voices[0];
        
        utterance.voice = preferredVoice;
    }
    
    // Add event listeners for speech events
    utterance.onstart = function() {
        console.log('🔊 Speaking: ' + word);
        addSpeechVisualFeedback(true);
    };
    
    utterance.onend = function() {
        console.log('🔇 Finished speaking: ' + word);
        addSpeechVisualFeedback(false);
    };
    
    utterance.onerror = function(event) {
        console.error('Speech synthesis error:', event.error);
        playFallbackSound();
    };
    
    // Speak the word
    window.speechSynthesis.speak(utterance);
}

/**
 * Fallback function for browsers without speech synthesis
 */
function playFallbackSound() {
    // Create a simple beep sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime); // A note
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
        
        console.log('🔊 Played fallback sound');
        
    } catch (error) {
        console.error('Audio fallback failed:', error);
        // Last resort: visual feedback only
        showFallbackMessage();
    }
}

/**
 * Show a visual message when audio is not available
 */
function showFallbackMessage() {
    const message = document.createElement('div');
    message.textContent = '🐟 FISH! 🐟';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
        color: white;
        padding: 1rem 2rem;
        border-radius: 25px;
        font-size: 2rem;
        font-weight: bold;
        z-index: 1000;
        animation: popIn 0.5s ease-out;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'popOut 0.5s ease-in forwards';
        setTimeout(() => message.remove(), 500);
    }, 1500);
}

/**
 * Add visual feedback during speech
 * @param {boolean} isSpeaking - Whether speech is active
 */
function addSpeechVisualFeedback(isSpeaking) {
    const button = document.getElementById('fishButton');
    const soundWaves = button.querySelector('.sound-waves');
    
    if (isSpeaking) {
        button.style.animation = 'pulse 0.5s ease-in-out infinite';
        soundWaves.style.animation = 'pulse 0.3s ease-in-out infinite';
        button.style.boxShadow = '0 12px 35px rgba(255, 107, 107, 0.6)';
    } else {
        button.style.animation = '';
        soundWaves.style.animation = 'pulse 1.5s ease-in-out infinite';
        button.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.3)';
    }
}

/**
 * Add click effect to button
 * @param {HTMLElement} button - The button element
 */
function addButtonClickEffect(button) {
    // Create ripple effect
    const ripple = document.createElement('span');
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple 0.6s linear;
        left: 50%;
        top: 50%;
        margin-left: -25px;
        margin-top: -25px;
        width: 50px;
        height: 50px;
        pointer-events: none;
    `;
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

/**
 * Initialize smooth scrolling for navigation links
 */
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Initialize interactive effects for fish elements
 */
function initializeInteractiveEffects() {
    // Make floating fish clickable
    const floatingFish = document.querySelectorAll('.floating-fish .fish');
    
    floatingFish.forEach(fish => {
        fish.style.cursor = 'pointer';
        fish.addEventListener('click', function() {
            // Random fish sounds/names
            const fishSounds = ['Blub blub!', 'Splash!', 'Glub glub!', 'Swimming!'];
            const randomSound = fishSounds[Math.floor(Math.random() * fishSounds.length)];
            
            // Speak the sound
            if ('speechSynthesis' in window) {
                speakWord(randomSound);
            }
            
            // Add bounce effect
            this.style.animation = 'bounce 0.5s ease-out';
            setTimeout(() => {
                this.style.animation = 'float 6s ease-in-out infinite';
                this.style.animationDelay = Math.random() * 5 + 's';
            }, 500);
        });
    });
    
    // Make swimming fish in aquarium clickable
    const swimmingFish = document.querySelectorAll('.swim-fish');
    
    swimmingFish.forEach(fish => {
        fish.style.cursor = 'pointer';
        fish.addEventListener('click', function() {
            speakWord('Swimming fish!');
            this.style.transform += ' scale(1.2)';
            setTimeout(() => {
                this.style.transform = this.style.transform.replace(' scale(1.2)', '');
            }, 300);
        });
    });
    
    // Make species cards speak their names
    const speciesCards = document.querySelectorAll('.species-card');
    
    speciesCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function() {
            const fishName = this.querySelector('h3').textContent;
            speakWord(fishName);
        });
    });
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes popIn {
        from {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        to {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }
    
    @keyframes popOut {
        from {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        to {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Load voices when they become available
if ('speechSynthesis' in window) {
    speechSynthesis.addEventListener('voiceschanged', function() {
        console.log('🔊 Speech synthesis voices loaded:', speechSynthesis.getVoices().length);
    });
}

console.log('🐠 Fish website JavaScript initialized successfully!');