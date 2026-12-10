// Relationship Start Date:
// Authentication Logic
document.addEventListener('DOMContentLoaded', () => {
    const loginOverlay = document.getElementById('login-overlay');
    const statusMsg = document.getElementById('status-msg');
    const dots = document.querySelectorAll('.dot');
    const numBtns = document.querySelectorAll('.num-btn:not(.delete-btn)');
    const deleteBtn = document.getElementById('delete-btn');

    const CORRECT_PIN = '111225';
    let currentInput = '';

    function updateDots() {
        dots.forEach((dot, index) => {
            if (index < currentInput.length) {
                dot.classList.add('filled');
            } else {
                dot.classList.remove('filled');
            }
        });
    }

    function checkPin() {
        if (currentInput === CORRECT_PIN) {
            handleSuccess();
        } else {
            handleError();
        }
    }

    function handleSuccess() {
        dots.forEach(dot => dot.classList.add('success'));
        statusMsg.textContent = 'Accesso autorizzato';
        statusMsg.style.color = '#00ff88';

        // Salva stato autenticato nella sessione
        sessionStorage.setItem('site_authenticated', 'true');

        // Esplosione confetti al login
        triggerBirthdayConfetti();

        setTimeout(() => {
            loginOverlay.classList.add('hidden');
            document.body.style.overflow = 'auto';

            setTimeout(() => {
                loginOverlay.style.display = 'none';
            }, 800);
        }, 800);
    }

    function handleError() {
        loginOverlay.classList.add('shake');
        dots.forEach(dot => dot.classList.add('error'));
        statusMsg.textContent = 'Data errata, riprova!';
        statusMsg.style.color = '#ff4d4d';

        setTimeout(() => {
            loginOverlay.classList.remove('shake');
            currentInput = '';
            updateDots();
            dots.forEach(dot => dot.classList.remove('error'));

            setTimeout(() => {
                statusMsg.textContent = 'Inserisci il PIN per entrare';
                statusMsg.style.color = '';
            }, 1000);
        }, 800);
    }

    // Event Listeners
    numBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentInput.length < CORRECT_PIN.length) {
                currentInput += btn.dataset.val;
                updateDots();
                if (currentInput.length === CORRECT_PIN.length) {
                    checkPin();
                }
            }
        });
    });

    deleteBtn.addEventListener('click', () => {
        if (currentInput.length > 0) {
            currentInput = currentInput.slice(0, -1);
            updateDots();
        }
    });

    // Supporto tastiera fisica
    document.addEventListener('keydown', (e) => {
        if (loginOverlay.style.display !== 'none') {
            if (e.key >= '0' && e.key <= '9') {
                if (currentInput.length < CORRECT_PIN.length) {
                    currentInput += e.key;
                    updateDots();
                    if (currentInput.length === CORRECT_PIN.length) {
                        checkPin();
                    }
                }
            } else if (e.key === 'Backspace') {
                if (currentInput.length > 0) {
                    currentInput = currentInput.slice(0, -1);
                    updateDots();
                }
            }
        }
    });

    // Mostra sempre il PIN pad all'avvio
    loginOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
});

// Countdown Timer Logic - Riavviato in tempo reale dal 11/12/2025
const startDate = new Date('2025-12-11T00:00:00'); // Fixed starting date();

let currentTimerMode = 0;
const timerModes = [
    { id: 'default', nextLabel: 'Soli Mesi' },
    { id: 'months', label: 'Mesi', nextLabel: 'Soli Giorni', calc: d => (d / (1000 * 60 * 60 * 24 * 30.436875)).toFixed(6) },
    { id: 'days', label: 'Giorni', nextLabel: 'Sole Ore', calc: d => (d / (1000 * 60 * 60 * 24)).toFixed(5) },
    { id: 'hours', label: 'Ore', nextLabel: 'Soli Minuti', calc: d => Math.floor(d / (1000 * 60 * 60)).toLocaleString('it-IT') },
    { id: 'minutes', label: 'Minuti', nextLabel: 'Soli Secondi', calc: d => Math.floor(d / (1000 * 60)).toLocaleString('it-IT') },
    { id: 'seconds', label: 'Secondi', nextLabel: 'Soli Millisecondi', calc: d => Math.floor(d / 1000).toLocaleString('it-IT') },
    { id: 'milliseconds', label: 'Millisecondi', nextLabel: 'Formato Standard', calc: d => Math.floor(d).toLocaleString('it-IT') }
];

document.addEventListener('DOMContentLoaded', () => {
    // ... existed logic ...

    // Timer Format Switcher
    const formatBtn = document.getElementById('format-btn');
    if (formatBtn) {
        formatBtn.addEventListener('click', () => {
            currentTimerMode = (currentTimerMode + 1) % timerModes.length;
            formatBtn.innerText = 'Converti in: ' + timerModes[currentTimerMode].nextLabel;

            if (currentTimerMode === 0) {
                document.getElementById('timer-default').classList.remove('hidden');
                document.getElementById('timer-single').classList.add('hidden');
            } else {
                document.getElementById('timer-default').classList.add('hidden');
                document.getElementById('timer-single').classList.remove('hidden');
                document.getElementById('single-label').innerText = timerModes[currentTimerMode].label;
            }
            updateTimer();
        });
    }
});

// Timer Logic in tempo reale
function updateTimer() {
    const now = new Date().getTime();
    const distance = now - startDate;

    if (currentTimerMode === 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        const milliseconds = Math.floor(distance % 1000);

        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
        document.getElementById('milliseconds').innerText = milliseconds.toString().padStart(3, '0');
    } else {
        const mode = timerModes[currentTimerMode];
        const val = mode.calc(distance);
        document.getElementById('single-value').innerText = val;
    }
}

// Timer attivo in tempo reale con aggiornamento rapido dei millisecondi
setInterval(updateTimer, 50);
updateTimer();

// Animated Number Counter Logic
const animateSingleCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const duration = 1500; // 1.5 seconds linear animation
    const startTime = performance.now();

    const updateCount = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const current = Math.floor(progress * target);

        counter.innerText = current.toLocaleString('it-IT');

        if (progress < 1) {
            requestAnimationFrame(updateCount);
        } else {
            counter.innerText = target.toLocaleString('it-IT');
        }
    };

    requestAnimationFrame(updateCount);
};

const animateTypingText = (element) => {
    const text = element.getAttribute('data-text');
    let index = 0;
    element.innerText = ''; // Clear content initially

    const typeCharacter = () => {
        if (index < text.length) {
            element.innerText += text.charAt(index);
            index++;
            // Randomize typing speed slightly for realism (50ms to 150ms)
            const typeSpeed = Math.random() * 100 + 50;
            setTimeout(typeCharacter, typeSpeed);
        }
    };

    typeCharacter();
};

// Click-to-Reveal Logic
document.querySelectorAll('.stat-card').forEach(card => {
    const btn = card.querySelector('.reveal-btn');
    const numberContainer = card.querySelector('.stat-number-container');
    const counterElement = card.querySelector('.stat-number');

    if (btn && numberContainer && counterElement) {
        btn.addEventListener('click', () => {
            // Hide the button
            btn.classList.add('hidden');
            // Show the number container
            numberContainer.classList.remove('hidden');

            // Start the appropriate animation for each counter found in the card
            card.querySelectorAll('.stat-number').forEach(counterElement => {
                if (counterElement.hasAttribute('data-text')) {
                    animateTypingText(counterElement);
                } else if (counterElement.hasAttribute('data-target')) {
                    animateSingleCounter(counterElement);
                }
            });
        });
    }
});

// Copy Coordinates Logic
window.copyCoordinates = function () {
    const coordsText = document.getElementById('kiss-coords').innerText;
    navigator.clipboard.writeText(coordsText).then(() => {
        const btn = document.querySelector('.copy-btn');
        const originalText = btn.innerText;

        btn.innerText = 'Copiato!';
        btn.classList.add('copied');

        setTimeout(() => {
            btn.innerText = originalText;
            btn.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Errore durante la copia: ', err);
    });
};

// Lovometro Animation Logic
const lovometroSection = document.getElementById('lovometro');
const loveBar = document.getElementById('love-bar');

if (lovometroSection && loveBar) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add a small delay for better effect
                setTimeout(() => {
                    loveBar.classList.add('filled');
                }, 500);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(lovometroSection);
}

// ----------------------------------------------------
// Quiz Logic
// ----------------------------------------------------
function checkQuiz(btn, isCorrect, nextStep) {
    const errorMsg = document.getElementById('quiz-error');
    if (isCorrect) {
        errorMsg.classList.add('hidden');
        btn.style.backgroundColor = 'var(--accent-color)';
        btn.style.color = 'white';
        btn.style.borderColor = 'var(--accent-glow)';

        setTimeout(() => {
            btn.closest('.quiz-step').classList.add('hidden');
            const nextEl = document.getElementById('quiz-question-' + nextStep);
            if (nextEl) {
                nextEl.classList.remove('hidden');
            }
        }, 600);
    } else {
        btn.style.backgroundColor = 'rgba(255, 50, 50, 0.3)';
        btn.style.borderColor = '#ff3333';
        errorMsg.classList.remove('hidden');

        // Simple shake by toggling class or inline style
        const step = btn.closest('.quiz-step');
        step.style.transform = 'translateX(10px)';
        setTimeout(() => step.style.transform = 'translateX(-10px)', 100);
        setTimeout(() => step.style.transform = 'translateX(10px)', 200);
        setTimeout(() => step.style.transform = 'translateX(0)', 300);

        setTimeout(() => {
            btn.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
            btn.style.borderColor = 'var(--glass-border)';
            errorMsg.classList.add('hidden');
        }, 1500);
    }
}





// ----------------------------------------------------
// Easter Egg: Heart Rain
// ----------------------------------------------------

// ----------------------------------------------------
// Easter Egg: Heart Rain
// ----------------------------------------------------
let secretClicks = 0;
let lastSecretClick = 0;

document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.getElementById('secret-trigger');
    if (trigger) {
        trigger.addEventListener('click', () => {
            const now = Date.now();
            if (now - lastSecretClick > 2000) {
                secretClicks = 1;
            } else {
                secretClicks++;
            }
            lastSecretClick = now;

            if (secretClicks === 3) {
                startHeartRain();
                secretClicks = 0; // Reset
            }
        });
    }
});

function startHeartRain() {
    const duration = 5000; // 5 seconds
    const interval = setInterval(createFallingHeart, 100);

    setTimeout(() => {
        clearInterval(interval);
    }, duration);
}

function createFallingHeart() {
    const heart = document.createElement('div');
    const emojis = ['❤️', '💖', '🥰', '✨', '🤍', '🧡', '💛', '💚', '💙', '💜'];

    heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    heart.classList.add('heart-emoji');

    // Random position and duration
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's'; // 3-5s
    heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';

    // Cleanup
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// ----------------------------------------------------
// Modern Music Player Logic
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const playPauseBtn = document.getElementById('play-pause-btn');
    const bgMusic = document.getElementById('bg-music');
    const vinylDisk = document.getElementById('vinyl-disk');
    const coverArt = document.getElementById('mp-cover-art');
    const progressFill = document.getElementById('mp-progress-fill');
    const currentTimeEl = document.getElementById('mp-current-time');
    const durationEl = document.getElementById('mp-duration');
    const playIcon = playPauseBtn?.querySelector('.play-icon');
    const pauseIcon = playPauseBtn?.querySelector('.pause-icon');

    if (!playPauseBtn || !bgMusic) return;

    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    function updateProgress() {
        if (bgMusic.duration) {
            const progress = (bgMusic.currentTime / bgMusic.duration) * 100;
            progressFill.style.width = progress + '%';
            currentTimeEl.textContent = formatTime(bgMusic.currentTime);
        }
        if (!bgMusic.paused) {
            requestAnimationFrame(updateProgress);
        }
    }

    bgMusic.addEventListener('loadedmetadata', () => {
        durationEl.textContent = formatTime(bgMusic.duration);
    });

    // Allow seeking by clicking on progress bar
    const progressBar = document.querySelector('.mp-progress-bar');
    if (progressBar) {
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percent = clickX / rect.width;
            if (bgMusic.duration) {
                bgMusic.currentTime = percent * bgMusic.duration;
                updateProgress();
            }
        });
    }

    function togglePlay() {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                vinylDisk.classList.add('playing');
                coverArt.classList.add('playing');
                playIcon.classList.add('hidden');
                pauseIcon.classList.remove('hidden');
                requestAnimationFrame(updateProgress);
            }).catch(err => console.error("Error playing audio:", err));
        } else {
            bgMusic.pause();
            vinylDisk.classList.remove('playing');
            coverArt.classList.remove('playing');
            playIcon.classList.remove('hidden');
            pauseIcon.classList.add('hidden');
        }
    }

    // Simple, robust click listener (browsers handle tap-to-click automatically)
    playPauseBtn.addEventListener('click', (e) => {
        e.preventDefault();
        togglePlay();
    });

    // Reset when audio ends
    bgMusic.addEventListener('ended', () => {
        vinylDisk.classList.remove('playing');
        coverArt.classList.remove('playing');
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
        progressFill.style.width = '0%';
        currentTimeEl.textContent = '0:00';
    });
});

// ----------------------------------------------------
// Magic Love Card - Love Reasons Generator
// ----------------------------------------------------
const loveReasons = [
    "Il tuo sorriso",
    "Le tue labbra",
    "I tuoi occhi",
    "La tua risata",
    "I tuoi piedi!! HIIHI",
    "I tuoi capelli",
    "Il tuo naso",
    "Le tue gambe",
    "Il tuo umorismo",
    "La tua schiena (sì, la amo così com'è)",
    "Le tue orecchie",
    "Come mi guardi",
    "Come mi baci",
    "Gli abbracci che mi dai",
    "TUTTO (sì, anche i difetti)",
    "La tua dolcezza",
];

let isDispensing = false;
let lastReasonIndex = -1;

/*
function dispenseLoveReason(e) {
    if (e) e.preventDefault();
    if (isDispensing) return;
    isDispensing = true;

    const card = document.getElementById('magic-card');
    const reasonText = document.getElementById('magic-reason-text');
    const btn = document.getElementById('magic-btn');
    const container = document.getElementById('magic-card-container');

    // Pick a random reason (avoid repeating the same one)
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * loveReasons.length);
    } while (randomIndex === lastReasonIndex && loveReasons.length > 1);
    lastReasonIndex = randomIndex;

    const reason = loveReasons[randomIndex];

    // Set the reason text before flipping
    reasonText.innerText = reason;

    // Lock scroll position to prevent jump during 3D transform
    const scrollY = window.scrollY || window.pageYOffset;
    const lockScroll = () => window.scrollTo(0, scrollY);

    // Flip the card
    card.classList.add('flipped');

    // Enforce scroll lock for a brief period (covers the transform start)
    lockScroll();
    const scrollLockId = setInterval(lockScroll, 16);
    setTimeout(() => clearInterval(scrollLockId), 150);

    // Disable button during animation
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.5';

    // Flip back after a delay so user can read
    setTimeout(() => {
        card.classList.remove('flipped');
        
        // Re-enable button after flip-back animation
        setTimeout(() => {
            btn.style.pointerEvents = '';
            btn.style.opacity = '';
            isDispensing = false;
        }, 800);
    }, 2500);
}

// Bind the magic button
document.addEventListener('DOMContentLoaded', () => {
    const magicBtn = document.getElementById('magic-btn');
    if (!magicBtn) return;
    
    magicBtn.addEventListener('click', (e) => {
        e.preventDefault();
        dispenseLoveReason(e);
    });
});
*/



// ----------------------------------------------------
// Scattered Polaroids Logic
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const polaroids = document.querySelectorAll('.polaroid-item');
    const gallery = document.getElementById('polaroid-gallery');
    if (!polaroids.length || !gallery) return;

    let highestZ = 10;

    // Initialize random rotations and positions
    polaroids.forEach(polaroid => {
        // Random rotation between -15 and +15 degrees
        const randomRot = Math.random() * 30 - 15;

        // Slight random offset from center for a messy pile look
        const randomX = Math.random() * 60 - 30;
        const randomY = Math.random() * 60 - 30;

        polaroid.dataset.rot = randomRot;
        polaroid.dataset.basex = randomX;
        polaroid.dataset.basey = randomY;

        polaroid.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRot}deg)`;

        // Drag logic
        let isDragging = false;
        let startX, startY, initialX = randomX, initialY = randomY;

        // Use pointer events for both mouse and touch support
        polaroid.addEventListener('pointerdown', (e) => {
            if (e.button && e.button !== 0) return; // Only left click
            e.preventDefault(); // Prevent default text selection

            isDragging = true;
            polaroid.classList.add('dragging');

            // Bring to front
            highestZ++;
            polaroid.style.zIndex = highestZ;

            startX = e.clientX;
            startY = e.clientY;

            // Revert scale slightly for dragging feel without losing rotation
            polaroid.style.transform = `translate(${initialX}px, ${initialY}px) rotate(${randomRot}deg) scale(1.05)`;
            polaroid.setPointerCapture(e.pointerId);
        });

        polaroid.addEventListener('pointermove', (e) => {
            if (!isDragging) return;

            const dx = e.clientX - startX;
            const dy = e.clientY - startY;

            const currentX = initialX + dx;
            const currentY = initialY + dy;

            polaroid.dataset.x = currentX;
            polaroid.dataset.y = currentY;

            polaroid.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${randomRot}deg) scale(1.05)`;
        });

        const stopDrag = (e) => {
            if (!isDragging) return;
            isDragging = false;
            polaroid.classList.remove('dragging');

            try {
                polaroid.releasePointerCapture(e.pointerId);
            } catch (err) { }

            if (polaroid.dataset.x !== undefined) initialX = parseFloat(polaroid.dataset.x);
            if (polaroid.dataset.y !== undefined) initialY = parseFloat(polaroid.dataset.y);

            polaroid.style.transform = `translate(${initialX}px, ${initialY}px) rotate(${randomRot}deg) scale(1)`;
        };

        polaroid.addEventListener('pointerup', stopDrag);
        polaroid.addEventListener('pointercancel', stopDrag);
    });
});

// ----------------------------------------------------
// Mesiversario Countdown Logic
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const ANNIVERSARY_DAY = 11; // 11th of each month
    const RELATIONSHIP_START = new Date('2025-12-11T00:00:00');

    const daysEl = document.getElementById('mesi-days');
    const hoursEl = document.getElementById('mesi-hours');
    const minutesEl = document.getElementById('mesi-minutes');
    const secondsEl = document.getElementById('mesi-seconds');
    const countdownEl = document.getElementById('mesiversario-countdown');
    const todayEl = document.getElementById('mesiversario-today');
    const subtitleEl = document.getElementById('mesiversario-subtitle');
    const monthNumberEl = document.getElementById('mesi-month-number');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    function getMonthNumber(date) {
        const startYear = RELATIONSHIP_START.getFullYear();
        const startMonth = RELATIONSHIP_START.getMonth();
        const currentYear = date.getFullYear();
        const currentMonth = date.getMonth();
        return (currentYear - startYear) * 12 + (currentMonth - startMonth);
    }

    function getNextMesiversario(nowDate) {
        const thisMonth11 = new Date(nowDate.getFullYear(), nowDate.getMonth(), ANNIVERSARY_DAY);

        if (nowDate.getDate() === ANNIVERSARY_DAY) {
            return null; // It's today!
        } else if (nowDate.getDate() < ANNIVERSARY_DAY) {
            return thisMonth11;
        } else {
            // Next month's 11th
            return new Date(nowDate.getFullYear(), nowDate.getMonth() + 1, ANNIVERSARY_DAY);
        }
    }

    let confettiFired = false;

    function updateMesiversario() {
        const now = new Date();
        const target = getNextMesiversario(now);

        if (target === null) {
            // It's mesiversario day!
            countdownEl.classList.add('hidden');
            todayEl.classList.remove('hidden');
            const monthNum = getMonthNumber(now);
            monthNumberEl.innerText = monthNum + '° mese insieme 🤍';
            subtitleEl.innerText = 'Oggi è il nostro mesiversario!';

            // Fire confetti once
            if (!confettiFired) {
                confettiFired = true;
                fireMesiversarioConfetti();
            }
        } else {
            countdownEl.classList.remove('hidden');
            todayEl.classList.add('hidden');

            const nextMonthNum = getMonthNumber(target);
            subtitleEl.innerText = 'Mancano al nostro ' + nextMonthNum + '° mese...';

            const diff = target.getTime() - now.getTime();
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            daysEl.innerText = days.toString().padStart(2, '0');
            hoursEl.innerText = hours.toString().padStart(2, '0');
            minutesEl.innerText = minutes.toString().padStart(2, '0');
            secondsEl.innerText = seconds.toString().padStart(2, '0');
        }
    }

    function fireMesiversarioConfetti() {
        const colors = ['#ff6b9d', '#c44dff', '#6e8efb', '#ffcc00', '#00ff88', '#ff3366'];
        const card = document.getElementById('mesiversario-card');
        if (!card) return;

        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = (Math.random() * 8 + 5) + 'px';
                confetti.style.height = (Math.random() * 8 + 5) + 'px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-10px';
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '9999';
                confetti.style.opacity = '1';
                confetti.style.transition = 'none';

                document.body.appendChild(confetti);

                const duration = 2000 + Math.random() * 2000;
                const swayX = (Math.random() - 0.5) * 200;
                const startTime = performance.now();

                function animateConfetti(time) {
                    const elapsed = time - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    confetti.style.top = (progress * window.innerHeight * 1.1) + 'px';
                    confetti.style.transform = `translateX(${Math.sin(progress * 6) * swayX}px) rotate(${progress * 720}deg)`;
                    confetti.style.opacity = progress > 0.8 ? 1 - ((progress - 0.8) / 0.2) : 1;

                    if (progress < 1) {
                        requestAnimationFrame(animateConfetti);
                    } else {
                        confetti.remove();
                    }
                }

                requestAnimationFrame(animateConfetti);
            }, i * 60);
        }
    }

    // Timer del mesiversario attivo in tempo reale ogni secondo
    updateMesiversario();
    setInterval(updateMesiversario, 1000);
});

// ----------------------------------------------------
// Secret Message Board Logic (Firebase Realtime)
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const messagesContainer = document.getElementById('board-messages');
    const emptyMsg = document.getElementById('board-empty');
    const input = document.getElementById('board-input');
    const sendBtn = document.getElementById('board-send-btn');

    if (!messagesContainer || !input || !sendBtn) return;

    const boardRef = db.ref('board-messages');

    function formatDate(timestamp) {
        const d = new Date(timestamp);
        const day = d.getDate().toString().padStart(2, '0');
        const month = (d.getMonth() + 1).toString().padStart(2, '0');
        const year = d.getFullYear();
        const hours = d.getHours().toString().padStart(2, '0');
        const mins = d.getMinutes().toString().padStart(2, '0');
        return `${day}/${month}/${year} alle ${hours}:${mins}`;
    }

    function renderMessages(messages) {
        messagesContainer.querySelectorAll('.board-note').forEach(n => n.remove());

        if (messages.length === 0) {
            emptyMsg.classList.remove('hidden');
        } else {
            emptyMsg.classList.add('hidden');
            messages.forEach((msg) => {
                const note = document.createElement('div');
                note.classList.add('board-note');

                const text = document.createElement('p');
                text.classList.add('board-note-text');
                text.textContent = msg.text;

                const time = document.createElement('span');
                time.classList.add('board-note-time');
                time.textContent = formatDate(msg.timestamp);

                const delBtn = document.createElement('button');
                delBtn.classList.add('board-note-delete');
                delBtn.innerHTML = '×';
                delBtn.title = 'Elimina';
                delBtn.addEventListener('click', () => {
                    boardRef.child(msg._key).remove();
                });

                note.appendChild(delBtn);
                note.appendChild(text);
                note.appendChild(time);
                messagesContainer.appendChild(note);
            });

            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    // Ascolta i cambiamenti in tempo reale dal database
    boardRef.on('value', (snapshot) => {
        const data = snapshot.val();
        const messages = [];
        if (data) {
            Object.keys(data).forEach(key => {
                messages.push({ ...data[key], _key: key });
            });
            // Ordina per timestamp
            messages.sort((a, b) => a.timestamp - b.timestamp);
        }
        renderMessages(messages);
    });

    function handleSend() {
        const text = input.value.trim();
        if (!text) return;

        // Salva nel database Firebase (si aggiorna da solo grazie al listener)
        boardRef.push({
            text: text,
            timestamp: Date.now()
        });

        input.value = '';

        sendBtn.classList.add('sent');
        const originalContent = sendBtn.innerHTML;
        sendBtn.innerHTML = '✓';
        setTimeout(() => {
            sendBtn.classList.remove('sent');
            sendBtn.innerHTML = originalContent;
        }, 1200);
    }

    sendBtn.addEventListener('click', handleSend);

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    });
});

// ----------------------------------------------------
// Travel Map Logic
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const mapElement = document.getElementById('wishlist-map');
    const listContainer = document.getElementById('map-places-list');
    if (!mapElement || !listContainer) return;

    // Initialize Leaflet Map
    const map = L.map('wishlist-map', {
        minZoom: 2,
        maxZoom: 12,
        worldCopyJump: true,
        attributionControl: false // Custom attribution below
    }).setView([20, 10], 2);

    // Add CartoDB Dark Matter tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // Define custom marker icons using L.divIcon
    const heartIcon = L.divIcon({
        className: 'custom-marker-heart',
        html: '<div class="marker-pulse-red"></div><div class="marker-icon-heart">❤️</div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -12]
    });

    const wishIcon = L.divIcon({
        className: 'custom-marker-wish',
        html: '<div class="marker-pulse-blue"></div><div class="marker-icon-wish">✈️</div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -12]
    });

    // Default Seeded places
    const defaultPlaces = [
        {
            id: 'tokyo',
            name: 'Tokyo, Giappone 🇯🇵',
            coords: [35.6762, 139.6503],
            type: 'wishlist'
        },
        {
            id: 'seoul',
            name: 'Seoul, Corea del Sud 🇰🇷',
            coords: [37.5665, 126.9780],
            type: 'wishlist'
        },
        {
            id: 'paris',
            name: 'Parigi, Francia 🇫🇷',
            coords: [48.8566, 2.3522],
            type: 'wishlist'
        },
        {
            id: 'reykjavik',
            name: 'Reykjavík, Islanda 🇮🇸',
            coords: [64.1466, -21.9426],
            type: 'wishlist'
        },
        {
            id: 'newyork',
            name: 'New York City, USA 🇺🇸',
            coords: [40.7128, -74.0060],
            type: 'wishlist'
        }
    ];

    const mapRef = db.ref('travel-map-custom');
    let markersMap = {}; // Keep track of marker objects by place ID
    let cachedCustomPlaces = []; // Cache locale aggiornato da Firebase

    // Ascolta i cambiamenti in tempo reale dal database
    mapRef.on('value', (snapshot) => {
        const data = snapshot.val();
        cachedCustomPlaces = [];
        if (data) {
            Object.keys(data).forEach(key => {
                cachedCustomPlaces.push({ ...data[key], _key: key });
            });
        }
        renderMapAndList();
    });

    // Render list and markers
    function renderMapAndList() {
        // Clear existing markers from map
        Object.values(markersMap).forEach(marker => map.removeLayer(marker));
        markersMap = {};

        const allPlaces = [...defaultPlaces, ...cachedCustomPlaces];

        // Clear sidebar list container
        listContainer.innerHTML = '';

        allPlaces.forEach(place => {
            // Determine icon and emoji
            const isMemory = place.type === 'memory';
            const icon = isMemory ? heartIcon : wishIcon;
            const emoji = isMemory ? '❤️' : '✈️';

            // Create Leaflet Marker
            const popupContent = `
                <div class="popup-title">${isMemory ? '🤍' : '✈️'} ${place.name}</div>
                <div class="popup-description">${place.desc}</div>
            `;
            const marker = L.marker(place.coords, { icon: icon })
                .bindPopup(popupContent)
                .addTo(map);

            markersMap[place.id] = marker;

            // Create sidebar list item
            const item = document.createElement('div');
            item.classList.add('map-item');
            item.dataset.id = place.id;

            const iconDiv = document.createElement('div');
            iconDiv.classList.add('map-item-icon');
            iconDiv.textContent = emoji;

            const contentDiv = document.createElement('div');
            contentDiv.classList.add('map-item-content');

            const titleEl = document.createElement('div');
            titleEl.classList.add('map-item-title');
            titleEl.textContent = place.name;

            const descEl = document.createElement('div');
            descEl.classList.add('map-item-desc');
            descEl.textContent = place.desc;

            contentDiv.appendChild(titleEl);
            contentDiv.appendChild(descEl);
            item.appendChild(iconDiv);
            item.appendChild(contentDiv);

            // Add delete button only for custom places
            if (!defaultPlaces.some(dp => dp.id === place.id)) {
                const deleteBtn = document.createElement('button');
                deleteBtn.classList.add('map-item-delete');
                deleteBtn.innerHTML = '×';
                deleteBtn.title = 'Rimuovi questo luogo';
                deleteBtn.addEventListener('click', (e) => {
                    e.stopPropagation(); // Prevent clicking the item
                    deleteCustomPlace(place.id);
                });
                item.appendChild(deleteBtn);
            }

            // Click listener for list item
            item.addEventListener('click', () => {
                // Remove active class from all items
                document.querySelectorAll('.map-item').forEach(el => el.classList.remove('active'));
                item.classList.add('active');

                // Fly to coordinate and open popup
                map.flyTo(place.coords, 6, {
                    animate: true,
                    duration: 1.5
                });

                // Open marker popup after transition
                setTimeout(() => {
                    marker.openPopup();
                }, 1000);
            });

            listContainer.appendChild(item);
        });
    }

    function addCustomPlace(lat, lng, name, desc) {
        const newPlace = {
            id: 'custom-' + Date.now(),
            name: name,
            coords: [lat, lng],
            desc: desc,
            type: 'wishlist'
        };
        // Salva su Firebase (il listener aggiornerà automaticamente la lista)
        mapRef.push(newPlace);
        renderMapAndList();

        // Highlight and focus the new item
        setTimeout(() => {
            const newItem = listContainer.querySelector(`[data-id="${newPlace.id}"]`);
            if (newItem) {
                newItem.click();
                newItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 300);
    }

    function deleteCustomPlace(id) {
        // Trova la chiave Firebase del posto da eliminare
        const place = cachedCustomPlaces.find(p => p.id === id);
        if (place && place._key) {
            mapRef.child(place._key).remove();
        }
    }

    // Map Click Listener to Add Place
    map.on('click', (e) => {
        const lat = e.latlng.lat;
        const lng = e.latlng.lng;

        // Custom modal prompt
        const name = window.prompt("Nome del luogo da visitare insieme (es: Londra, Islanda, ecc.):");
        if (!name) return; // Cancelled

        const desc = window.prompt(`Cosa vogliamo fare a ${name}? (es: Vedere i musei, mangiare dolci, ecc.):`);
        if (desc === null) return; // Cancelled

        addCustomPlace(lat, lng, name, desc || 'Nessuna descrizione inserita.');
    });

    // Fix hidden-container leaflet tile loading bug by calling invalidateSize when map becomes visible
    if (window.IntersectionObserver) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    map.invalidateSize();
                }
            });
        }, { threshold: 0.1 });
        observer.observe(mapElement);
    } else {
        // Fallback for browsers without observer
        setTimeout(() => {
            map.invalidateSize();
        }, 2000);
    }

    // Initial Render
    renderMapAndList();
});

// ----------------------------------------------------
// Quadernino dei Ricordi (Memories Notebook) Logic
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEY = 'lix-memories-book';
    const memoriesList = document.getElementById('memories-list');
    const memoryForm = document.getElementById('memory-form');
    const memoryTitle = document.getElementById('memory-title');
    const memoryDate = document.getElementById('memory-date');
    const memoryDesc = document.getElementById('memory-desc');
    const memoryEmojiInput = document.getElementById('memory-emoji');
    const emojiSelector = document.getElementById('memory-emoji-selector');
    const searchInput = document.getElementById('memory-search');

    if (!memoriesList || !memoryForm) return;

    // Function to strip emojis from titles
    function cleanTitleString(str) {
        if (!str) return '';
        return str.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '') // Strips surrogate pairs (most emojis)
                  .replace(/[\u2700-\u27BF]|[\u2600-\u26FF]|[\u2B50]/g, '') // Strips BMP emojis
                  .replace(/\s+/g, ' ')
                  .trim();
    }

    // Seed data
    const defaultMemories = [
        {
            id: 'seed-1',
            title: 'Il nostro primo messaggio WhatsApp',
            date: '2025-11-29',
            desc: 'La prima scintilla... Da quel "Ciao" non abbiamo mai smesso di scriverci nemmeno per un giorno.',
            emoji: '✨'
        },
        {
            id: 'seed-2',
            title: 'Il nostro primo bacio',
            date: '2025-12-05',
            desc: 'A Grosseto, una delle serate più fredde ma allo stesso tempo più calde e magiche della mia vita.',
            emoji: '🤍'
        },
        {
            id: 'seed-3',
            title: 'La nostra prima notte insieme',
            date: '2026-07-12',
            desc: 'Prima nottata passata insieme! Rimasti svegli a parlare, ridere e coccolarci fino alle 6 del mattino... Indimenticabile. 🤍',
            emoji: '🛌'
        }
    ];

    const memoriesRef = db.ref('memories-book');
    let cachedMemories = [];

    // Ascolta i ricordi in tempo reale da Firebase
    memoriesRef.on('value', (snapshot) => {
        const data = snapshot.val();
        if (!data) {
            // Se il database è vuoto la prima volta, carichiamo i seed predefiniti
            defaultMemories.forEach(m => memoriesRef.push(m));
            cachedMemories = defaultMemories.map(m => ({ ...m, title: cleanTitleString(m.title) }));
        } else {
            cachedMemories = Object.keys(data).map(key => ({
                ...data[key],
                _key: key,
                title: cleanTitleString(data[key].title)
            }));
        }
        renderMemories();
    });

    function formatDateString(dateStr) {
        if (!dateStr) return '';
        const parts = dateStr.split('-');
        if (parts.length !== 3) return dateStr;
        const [year, month, day] = parts;
        
        // Months in Italian
        const months = [
            'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
            'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
        ];
        const monthIndex = parseInt(month, 10) - 1;
        return `${parseInt(day, 10)} ${months[monthIndex]} ${year}`;
    }

    function renderMemories() {
        const searchTerm = searchInput.value.toLowerCase().trim();

        // Clear existing memories rendering
        memoriesList.innerHTML = '';

        // Filter and sort (most recent date first)
        const filtered = cachedMemories.filter(m => {
            return (m.title && m.title.toLowerCase().includes(searchTerm)) || 
                   (m.desc && m.desc.toLowerCase().includes(searchTerm)) ||
                   (m.date && m.date.includes(searchTerm));
        }).sort((a, b) => new Date(b.date) - new Date(a.date));

        if (filtered.length === 0) {
            const emptyContainer = document.createElement('div');
            emptyContainer.classList.add('memories-empty');
            emptyContainer.innerHTML = `
                <div class="memories-empty-icon">📖</div>
                <p class="memories-empty-text">Nessun ricordo trovato... Scrivine uno a sinistra!</p>
            `;
            memoriesList.appendChild(emptyContainer);
            return;
        }

        filtered.forEach(memory => {
            const card = document.createElement('div');
            card.classList.add('memory-card');

            const header = document.createElement('div');
            header.classList.add('memory-header');

            const meta = document.createElement('div');
            meta.classList.add('memory-meta');

            const titleEl = document.createElement('div');
            titleEl.classList.add('memory-card-title');
            titleEl.textContent = memory.title;

            const dateEl = document.createElement('div');
            dateEl.classList.add('memory-card-date');
            dateEl.textContent = formatDateString(memory.date);

            meta.appendChild(titleEl);
            meta.appendChild(dateEl);
            header.appendChild(meta);

            const textEl = document.createElement('p');
            textEl.classList.add('memory-card-text');
            textEl.textContent = (memory.emoji ? memory.emoji + ' ' : '') + memory.desc;

            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('memory-delete-btn');
            deleteBtn.innerHTML = '×';
            deleteBtn.title = 'Elimina questo ricordo';
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (window.confirm(`Sei sicuro di voler eliminare il ricordo "${memory.title}"?`)) {
                    deleteMemory(memory.id || memory._key);
                }
            });

            card.appendChild(header);
            card.appendChild(textEl);
            card.appendChild(deleteBtn);
            
            memoriesList.appendChild(card);
        });
    }

    function deleteMemory(idOrKey) {
        const mem = cachedMemories.find(m => m.id === idOrKey || m._key === idOrKey);
        if (mem && mem._key) {
            memoriesRef.child(mem._key).remove();
        }
    }

    // Emoji selection logic
    if (emojiSelector) {
        const opts = emojiSelector.querySelectorAll('.emoji-opt');
        opts.forEach(opt => {
            opt.addEventListener('click', () => {
                opts.forEach(o => o.classList.remove('active'));
                opt.classList.add('active');
                memoryEmojiInput.value = opt.dataset.emoji;
            });
        });
    }

    // Search logic
    searchInput.addEventListener('input', renderMemories);

    // Form submit logic
    memoryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = cleanTitleString(memoryTitle.value.trim());
        const date = memoryDate.value;
        const desc = memoryDesc.value.trim();
        const emoji = memoryEmojiInput.value;

        if (!title || !date || !desc) return;

        const newMemory = {
            id: 'memory-' + Date.now(),
            title: title,
            date: date,
            desc: desc,
            emoji: emoji
        };

        // Salva su Firebase (il listener aggiornerà la lista su tutti i dispositivi!)
        memoriesRef.push(newMemory);

        // Reset form
        memoryTitle.value = '';
        memoryDesc.value = '';
        
        // Reset emoji active state
        if (emojiSelector) {
            const opts = emojiSelector.querySelectorAll('.emoji-opt');
            opts.forEach((o, i) => {
                if (i === 0) {
                    o.classList.add('active');
                    memoryEmojiInput.value = o.dataset.emoji;
                } else {
                    o.classList.remove('active');
                }
            });
        }

        // Keep date input to today's date
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        memoryDate.value = `${yyyy}-${mm}-${dd}`;

        renderMemories();

        // Scroll to the list of memories
        memoriesList.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    // Set today's date in form by default
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    memoryDate.value = `${yyyy}-${mm}-${dd}`;

    // Initial render
    renderMemories();

    // -------------------------------------------------------------
    // Blow Candles Action (Birthday Intro Modal)
    // -------------------------------------------------------------
    const blowBtn = document.getElementById('blow-candles-btn');
    if (blowBtn) {
        blowBtn.addEventListener('click', () => {
            triggerBirthdayConfetti(true);

            const flame1 = document.getElementById('modal-flame-1');
            const flame2 = document.getElementById('modal-flame-2');
            if (flame1) flame1.style.opacity = '0';
            if (flame2) flame2.style.opacity = '0';

            const bgMusic = document.getElementById('bg-music');
            if (bgMusic) {
                bgMusic.play().catch(() => {});
            }

            const bdayModal = document.getElementById('birthday-intro-modal');
            if (bdayModal) {
                bdayModal.classList.add('fade-out');
                setTimeout(() => {
                    bdayModal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }, 800);
            }
        });
    }
});

// -------------------------------------------------------------
// Confetti Fireworks Engine
// -------------------------------------------------------------
function triggerBirthdayConfetti(isMega = false) {
    if (typeof confetti === 'function') {
        const count = isMega ? 220 : 100;
        confetti({
            particleCount: count,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#ffd700', '#ff69b4', '#00ccff', '#ffffff', '#ff1493']
        });

        if (isMega) {
            setTimeout(() => {
                confetti({
                    particleCount: 80,
                    angle: 60,
                    spread: 60,
                    origin: { x: 0 }
                });
                confetti({
                    particleCount: 80,
                    angle: 120,
                    spread: 60,
                    origin: { x: 1 }
                });
            }, 300);
        }
    }
}

// -------------------------------------------------------------
// -------------------------------------------------------------
// PIN Screen Birthday Countdown & Unlock Logic (24 Settembre)
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const pinTimerContainer = document.getElementById('pin-bday-timer-container');
    const pinBtnContainer = document.getElementById('pin-bday-btn-container');
    const pinExpiredContainer = document.getElementById('pin-bday-expired-container');
    const pinDays = document.getElementById('pin-days');
    const pinHours = document.getElementById('pin-hours');
    const pinMinutes = document.getElementById('pin-minutes');
    const pinSeconds = document.getElementById('pin-seconds');
    const pinWidget = document.getElementById('pin-birthday-widget');

    // Birthday starts: 24 September 2026 00:00:00
    const bdayStartDate = new Date('2026-09-24T00:00:00').getTime();
    // Birthday ends (Autodestruction): 24 September 2026 23:59:59.999 (25 Sept 00:00:00)
    const bdayEndDate = new Date('2026-09-25T00:00:00').getTime();

    // Password di sicurezza per la simulazione (5893)
    const SIM_PASSWORD = '5893';

    // La simulazione è consentita SOLO se è stata inserita la password corretta
    let isTestUnlocked = sessionStorage.getItem('bday_sim_auth') === SIM_PASSWORD;

    // Gestione Modal Password Simulazione
    const simModal = document.getElementById('sim-pwd-modal');
    const simInput = document.getElementById('sim-pwd-input');
    const simError = document.getElementById('sim-pwd-error');
    const simConfirmBtn = document.getElementById('sim-pwd-confirm');
    const simCancelBtn = document.getElementById('sim-pwd-cancel');
    const simCloseBtn = document.getElementById('sim-pwd-close');
    const simBackdrop = document.getElementById('sim-pwd-backdrop');

    function openSimulationPasswordModal(onSuccess) {
        if (!simModal) {
            const entered = prompt('Inserisci la password per attivare la simulazione:');
            if (entered === SIM_PASSWORD) {
                if (typeof onSuccess === 'function') onSuccess();
            } else if (entered !== null) {
                alert('Password errata! Accesso negato ❌');
            }
            return;
        }

        if (simError) simError.classList.add('hidden');
        if (simInput) {
            simInput.value = '';
            simModal.classList.remove('hidden');
            setTimeout(() => simInput.focus(), 100);
        }

        function closeSimModal() {
            if (simModal) simModal.classList.add('hidden');
            cleanupListeners();
        }

        function handleConfirm() {
            const val = simInput ? simInput.value.trim() : '';
            if (val === SIM_PASSWORD) {
                closeSimModal();
                if (typeof onSuccess === 'function') onSuccess();
            } else {
                if (simError) {
                    simError.classList.remove('hidden');
                    simError.innerText = 'Password errata! Riprova ❌';
                }
                if (simInput) {
                    simInput.select();
                }
            }
        }

        function handleKey(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleConfirm();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                closeSimModal();
            }
        }

        function cleanupListeners() {
            if (simConfirmBtn) simConfirmBtn.removeEventListener('click', handleConfirm);
            if (simCancelBtn) simCancelBtn.removeEventListener('click', closeSimModal);
            if (simCloseBtn) simCloseBtn.removeEventListener('click', closeSimModal);
            if (simBackdrop) simBackdrop.removeEventListener('click', closeSimModal);
            document.removeEventListener('keydown', handleKey);
        }

        if (simConfirmBtn) simConfirmBtn.addEventListener('click', handleConfirm);
        if (simCancelBtn) simCancelBtn.addEventListener('click', closeSimModal);
        if (simCloseBtn) simCloseBtn.addEventListener('click', closeSimModal);
        if (simBackdrop) simBackdrop.addEventListener('click', closeSimModal);
        document.addEventListener('keydown', handleKey);
    }

    // Secret double-click on widget header to toggle test mode (richiede password)
    if (pinWidget) {
        const divider = pinWidget.querySelector('.pin-bday-divider');
        if (divider) {
            divider.title = 'Doppio click per testare la modalità compleanno (richiede password)';
            divider.style.cursor = 'pointer';
            divider.addEventListener('dblclick', (e) => {
                e.preventDefault();
                if (isTestUnlocked) {
                    isTestUnlocked = false;
                    sessionStorage.removeItem('bday_sim_auth');
                    sessionStorage.removeItem('bday_test_mode');
                    updateTestBtnUI();
                    updatePinCountdown();
                } else {
                    openSimulationPasswordModal(() => {
                        isTestUnlocked = true;
                        sessionStorage.setItem('bday_sim_auth', SIM_PASSWORD);
                        sessionStorage.setItem('bday_test_mode', 'true');
                        updateTestBtnUI();
                        updatePinCountdown();
                        if (typeof triggerBirthdayConfetti === 'function') {
                            triggerBirthdayConfetti(true);
                        }
                    });
                }
            });
        }
    }

    const testSimulateBtn = document.getElementById('test-simulate-24-btn');
    function updateTestBtnUI() {
        if (!testSimulateBtn) return;
        if (isTestUnlocked) {
            testSimulateBtn.innerHTML = '🔄 Disattiva simulazione (Torna a oggi)';
            testSimulateBtn.classList.add('active');
        } else {
            testSimulateBtn.innerHTML = '🧪 Simula che sia il 24 Settembre';
            testSimulateBtn.classList.remove('active');
        }
    }
    updateTestBtnUI();

    if (testSimulateBtn) {
        testSimulateBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (isTestUnlocked) {
                // Se già attiva, un click la disattiva subito senza richiedere password
                isTestUnlocked = false;
                sessionStorage.removeItem('bday_sim_auth');
                sessionStorage.removeItem('bday_test_mode');
                updateTestBtnUI();
                updatePinCountdown();
            } else {
                // Richiede obbligatoriamente la password 5893
                openSimulationPasswordModal(() => {
                    isTestUnlocked = true;
                    sessionStorage.setItem('bday_sim_auth', SIM_PASSWORD);
                    sessionStorage.setItem('bday_test_mode', 'true');
                    updateTestBtnUI();
                    updatePinCountdown();
                    if (typeof triggerBirthdayConfetti === 'function') {
                        triggerBirthdayConfetti(true);
                    }
                });
            }
        });
    }

    function updatePinCountdown() {
        if (!pinTimerContainer || !pinBtnContainer) return;

        const now = new Date().getTime();

        // If in test mode, simulate that birthday has arrived
        if (isTestUnlocked) {
            pinTimerContainer.classList.add('hidden');
            pinBtnContainer.classList.remove('hidden');
            if (pinExpiredContainer) pinExpiredContainer.classList.add('hidden');
            const ctaBtn = document.getElementById('pin-bday-cta-btn');
            if (ctaBtn) ctaBtn.href = 'compleanno.html?test=1';
            return;
        }

        const distanceToStart = bdayStartDate - now;
        const distanceToEnd = bdayEndDate - now;

        if (distanceToStart > 0) {
            // Before 24 Sept 00:00:00: Show Countdown
            pinTimerContainer.classList.remove('hidden');
            pinBtnContainer.classList.add('hidden');
            if (pinExpiredContainer) pinExpiredContainer.classList.add('hidden');

            const days = Math.floor(distanceToStart / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distanceToStart % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distanceToStart % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distanceToStart % (1000 * 60)) / 1000);

            if (pinDays) pinDays.innerText = days.toString().padStart(2, '0');
            if (pinHours) pinHours.innerText = hours.toString().padStart(2, '0');
            if (pinMinutes) pinMinutes.innerText = minutes.toString().padStart(2, '0');
            if (pinSeconds) pinSeconds.innerText = seconds.toString().padStart(2, '0');
        } else if (distanceToEnd > 0) {
            // During 24 Sept (00:00:00 to 23:59:59): Timer turns into the action button!
            pinTimerContainer.classList.add('hidden');
            pinBtnContainer.classList.remove('hidden');
            if (pinExpiredContainer) pinExpiredContainer.classList.add('hidden');
            const ctaBtn = document.getElementById('pin-bday-cta-btn');
            if (ctaBtn) ctaBtn.href = 'compleanno.html';
        } else {
            // After 24 Sept: Expired / Self-destructed
            pinTimerContainer.classList.add('hidden');
            pinBtnContainer.classList.add('hidden');
            if (pinExpiredContainer) pinExpiredContainer.classList.remove('hidden');
        }
    }

    if (pinWidget) {
        setInterval(updatePinCountdown, 1000);
        updatePinCountdown();
    }
});

// -------------------------------------------------------------
// Gestione Modal Informazioni Pausa Cronometro
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const pauseModal = document.getElementById('pause-info-modal');
    const pauseBackdrop = document.getElementById('pause-modal-backdrop');
    const pauseClose = document.getElementById('pause-modal-close');
    const heroBtn = document.getElementById('hero-pause-btn');
    const mesiBtn = document.getElementById('mesi-pause-btn');

    function openPauseModal() {
        if (pauseModal) pauseModal.classList.remove('hidden');
    }

    function closePauseModal() {
        if (pauseModal) pauseModal.classList.add('hidden');
    }

    if (heroBtn) heroBtn.addEventListener('click', openPauseModal);
    if (mesiBtn) mesiBtn.addEventListener('click', openPauseModal);
    if (pauseBackdrop) pauseBackdrop.addEventListener('click', closePauseModal);
    if (pauseClose) pauseClose.addEventListener('click', closePauseModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && pauseModal && !pauseModal.classList.contains('hidden')) {
            closePauseModal();
        }
    });
});





// =========================================
// Chat Relationship Statistics Journey & Secret Board Toggle
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const goToChatStatsBtn = document.getElementById('go-to-chat-stats-btn');
    const chatJourneySection = document.getElementById('chat-stats-journey');
    if (goToChatStatsBtn && chatJourneySection) {
        goToChatStatsBtn.addEventListener('click', () => {
            chatJourneySection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    const toggleSecretBoardBtn = document.getElementById('toggle-secret-board-btn');
    const secretBoard = document.getElementById('secret-board');
    if (toggleSecretBoardBtn && secretBoard) {
        toggleSecretBoardBtn.addEventListener('click', () => {
            const isHidden = secretBoard.classList.toggle('hidden');
            if (!isHidden) {
                toggleSecretBoardBtn.textContent = 'Nascondi chat per pensieri';
                secretBoard.scrollIntoView({ behavior: 'smooth' });
            } else {
                toggleSecretBoardBtn.textContent = 'Apri chat per pensieri 💬';
            }
        });
    }

    const journeyBlocks = document.querySelectorAll('.journey-block');
    if (journeyBlocks.length > 0) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const block = entry.target;
                block.classList.add('visible');

                // Animate counters inside this block
                block.querySelectorAll('.journey-count').forEach((el) => {
                    if (!el.dataset.animated) {
                        el.dataset.animated = 'true';
                        animateSingleCounter(el);
                    }
                });

                // Animate progress/comparison bars inside this block
                block.querySelectorAll('[data-width]').forEach((bar) => {
                    bar.style.width = bar.getAttribute('data-width');
                });

                obs.unobserve(block);
            });
        }, { threshold: 0.18 });

        journeyBlocks.forEach((block) => observer.observe(block));
    }
});
