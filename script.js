// Create twinkling stars
function createStars() {
    const count = 200;
    // Create or get container
    let container = document.getElementById('star-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'star-container';
        document.body.prepend(container);
    } else {
        container.innerHTML = ''; // Clear existing
    }

    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;

        // Microscopic size: 1px to 2px mainly, occasional 3px
        const size = Math.random() < 0.9 ? Math.random() * 1.5 + 0.5 : Math.random() * 2 + 1;

        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = x + '%';
        star.style.top = y + '%';

        // Random animation properties for natural twinkling
        const duration = Math.random() * 3 + 2; // 2-5s
        const delay = Math.random() * 5;

        star.style.animationDuration = duration + 's';
        star.style.animationDelay = delay + 's';

        container.appendChild(star);
    }
}
createStars();

// Typing Effect for Hero
const typingElement = document.querySelector('.typing-effect');
const phrases = ["Building Quality", "Preventing Bugs", "Automating Tests"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeHero() {
    const current = phrases[phraseIndex];
    if (isDeleting) {
        typingElement.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeHero, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeHero, 500);
    } else {
        setTimeout(typeHero, isDeleting ? 50 : 100);
    }
}
typeHero();

// Terminal Typing
const terminalBox = document.getElementById('terminal-box');
const lines = [
    { text: "deepak@qa:~$ cat about_me.txt", type: 'cmd' },
    { text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", type: 'out' },
    { text: "  👤 DEEPAK KUMAR RANA | Automation Engineer", type: 'out' },
    { text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", type: 'out' },
    { text: "", type: 'out' },
    { text: "deepak@qa:~$ ./check_status.sh", type: 'cmd' },
    { text: "💼 Role: Automation Engineer", type: 'out' },
    { text: "📍 Location: India", type: 'out' },
    { text: " Education: MCA Graduate | QSpiders Trained", type: 'out' },
    { text: "", type: 'out' },
    { text: "deepak@qa:~$ ls -la skills/", type: 'cmd' },
    { text: "drwxr-xr-x  automation/   [Selenium, TestNG, Cucumber]", type: 'out' },
    { text: "drwxr-xr-x  languages/    [Java, SQL]", type: 'out' },
    { text: "drwxr-xr-x  tools/        [Maven, Git, Jira, Jenkins]", type: 'out' },
    { text: "drwxr-xr-x  frameworks/   [POM, Data-Driven, Hybrid]", type: 'out' },
    { text: "", type: 'out' },
    { text: "deepak@qa:~$ echo $CONTACT_INFO", type: 'cmd' },
    { text: "📧 contact.deepakrana.work@gmail.com", type: 'out' },
    { text: "💼 linkedin.com/in/deepak-6753z", type: 'out' },
    { text: "💻 github.com/x9code", type: 'out' },
    { text: "", type: 'out' },
    { text: "deepak@qa:~$ echo 'Let's collaborate!'", type: 'cmd' },
    { text: "🤝 Open for networking & collaboration!", type: 'out' },
    { text: "deepak@qa:~$ ", type: 'cmd' }
];

let lineIdx = 0;
let charIdx = 0;
let started = false;

function typeTerminal() {
    if (lineIdx >= lines.length) {
        const cursor = document.createElement('span');
        cursor.className = 'cursor-blink-terminal';
        terminalBox.appendChild(cursor);
        return;
    }

    const current = lines[lineIdx];
    let div = terminalBox.children[lineIdx];
    if (!div) {
        div = document.createElement('div');
        div.style.marginBottom = '0.5rem';
        terminalBox.appendChild(div);
    }

    if (current.type === 'cmd') {
        const promptHtml = '<span class="path">deepak@qa</span>:<span class="path">~</span>$ ';
        const textToType = current.text.replace("deepak@qa:~$ ", "");

        if (textToType === "") {
            div.innerHTML = promptHtml;
            lineIdx++;
            setTimeout(typeTerminal, 500);
            return;
        }

        div.innerHTML = promptHtml + '<span class="cmd">' + textToType.substring(0, charIdx + 1) + '</span>';
        charIdx++;

        if (charIdx < textToType.length) {
            setTimeout(typeTerminal, 50);
        } else {
            lineIdx++;
            charIdx = 0;
            setTimeout(typeTerminal, 300);
        }
    } else {
        div.innerHTML = '<span class="output">' + current.text + '</span>';
        lineIdx++;
        setTimeout(typeTerminal, 150);
    }
}

const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
        started = true;
        typeTerminal();
    }
});
obs.observe(document.querySelector('.terminal'));

// Fade-in animations
const fadeObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

const staggerContainers = document.querySelectorAll('.skills-constellation, .projects-grid, .philosophy-grid, .education-grid');

staggerContainers.forEach(container => {
    const children = container.children;
    Array.from(children).forEach((child, index) => {
        child.style.opacity = '0';
        child.style.transform = 'translateY(30px)';
        child.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        child.style.transitionDelay = `${index * 0.12}s`; // Stagger effect
        fadeObs.observe(child);
    });
});

// Fallback for standalone items not in grids
document.querySelectorAll('.hero-content > *').forEach((el, index) => {
    // Already handled by CSS animation but JS offers more control if needed
    // Leaving CSS animations alone for hero
});


// Daily Theme Logic
// Theme Definitions for Menu (Moved up for initialization)
const themes = [
    { name: "Nature", color: "#4ade80" },
    { name: "Volcano", color: "#ef4444" },
    { name: "Ocean", color: "#06b6d4" },
    { name: "Synthwave", color: "#d946ef" },
    { name: "Sunset", color: "#f59e0b" },
    { name: "Cyber", color: "#00ff41" },
    { name: "League", color: "#C89B3C" },
    { name: "Anime", color: "#FF0055" },
    { name: "Cyberpunk", color: "#facc15" },
    { name: "Sakura", color: "#ff80bf" }
];

let currentThemeIndex = new Date().getDay(); // 0-6

function applyTheme(index) {
    // Remove all existing theme classes
    for (let i = 1; i <= 15; i++) {
        document.body.classList.remove(`theme-${i}`);
    }
    // Add new theme class (All themes now have a class)
    // Map index 0 to theme-1 (Nature), etc.
    const themeClassIndex = (index % themes.length) + 1;
    document.body.classList.add(`theme-${themeClassIndex}`);
}

// Initial Apply
applyTheme(currentThemeIndex);

const themeCycler = document.getElementById('themeCycler');
const themeArrow = document.getElementById('themeArrow');
const themeDropdown = document.getElementById('themeDropdown');

// Populate Dropdown
themes.forEach((theme, index) => {
    const li = document.createElement('li');
    li.className = 'theme-option';
    li.innerHTML = `<span class="theme-dot" style="background: ${theme.color}"></span>${theme.name}`;
    li.addEventListener('click', () => {
        currentThemeIndex = index;
        switchToTheme(index);
        themeDropdown.classList.remove('show');
    });
    themeDropdown.appendChild(li);
});

function switchToTheme(index) {
    // NOTE: Removed "Force Dark Mode" Logic
    // We now allow switching themes while staying in Light Mode
    applyTheme(index);
}

if (themeCycler) {
    themeCycler.addEventListener('click', () => {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        switchToTheme(currentThemeIndex);
    });
}

if (themeArrow) {
    themeArrow.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent closing immediately
        themeDropdown.classList.toggle('show');
        themeArrow.textContent = themeDropdown.classList.contains('show') ? '▼' : '▲';
    });
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.theme-wrapper')) {
        themeDropdown.classList.remove('show');
        if (themeArrow) themeArrow.textContent = '▲';
    }
});

// Theme Toggle Logic
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeIcon.textContent = '🌑';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeIcon.textContent = isLight ? '🌑' : '☀️';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Mobile Menu Logic
const menuBtn = document.querySelector('.menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-btn');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    });
}



// Mobile Link Click Handler
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Space Shuttle Cursor Logic with Contrails
const cursorShuttle = document.querySelector('[data-cursor-shuttle]');
const contrailContainer = document.querySelector('[data-contrail-container]');

// Only activate custom cursor if elements exist and device has fine pointer
if (cursorShuttle && contrailContainer && window.matchMedia("(pointer: fine)").matches) {
    let lastX = 0;
    let lastY = 0;
    let frameCount = 0;

    window.addEventListener("mousemove", function (e) {
        const posX = e.clientX;
        const posY = e.clientY;

        // Update shuttle position
        cursorShuttle.style.left = `${posX}px`;
        cursorShuttle.style.top = `${posY}px`;

        // Spawn contrail particles (throttle to every 3rd frame for performance)
        frameCount++;
        if (frameCount % 3 === 0) {
            createContrailParticle(posX, posY);
        }

        lastX = posX;
        lastY = posY;
    });

    // Create contrail particle
    function createContrailParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'contrail-particle';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;

        contrailContainer.appendChild(particle);

        // Remove particle after animation completes
        setTimeout(() => {
            particle.remove();
        }, 1200);
    }

    // Add hover effect for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .theme-toggle, .project-card, .skill-orb, .phil-card');


    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorShuttle.classList.add('hovered');
        });

        el.addEventListener('mouseleave', () => {
            cursorShuttle.classList.remove('hovered');
        });
    });
}

// Mouse Parallax for Background


// Revised Parallax to not break 'float' animation
// We will move the '.bg-animation' container itself slightly
const bgContainer = document.querySelector('.bg-animation');
if (bgContainer) {
    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;

        bgContainer.style.transform = `translateX(${x}px) translateY(${y}px)`;
    });
}
