// ─── Initialize Custom Cursor with Creative Effects ────────────────────
const cursorDot = document.getElementById('cursor-dot');
let lastMouseX = 0, lastMouseY = 0;
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;

// Smooth lerp helper
const lerp = (start, end, amt) => (1 - amt) * start + amt * end;

if (cursorDot) {
    // Set initial cursor position
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
    cursorDot.style.display = 'block';
    cursorDot.style.visibility = 'visible';
    
    // Smoothly update cursor position
    const updateCursorLoop = () => {
        // Lerp coordinates for lag/damping effect
        cursorX = lerp(cursorX, mouseX, 0.45);
        cursorY = lerp(cursorY, mouseY, 0.45);
        
        cursorDot.style.left = cursorX + 'px';
        cursorDot.style.top = cursorY + 'px';
        
        // Keep it as a perfect circle centered on mouse coordinates
        cursorDot.style.transform = `translate(-50%, -50%)`;
        
        requestAnimationFrame(updateCursorLoop);
    };
    
    // Start cursor animation loop
    updateCursorLoop();
    
    // ─── Particle Trail System ──────────────────────────────────────
    const createParticle = (x, y, type = 'cyan') => {
        const particle = document.createElement('div');
        particle.className = `cursor-particle ${type}`;
        
        const size = Math.random() * 5 + 3;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 4 + 2;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        // Use CSS custom properties for animation
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => particle.remove(), 1000);
    };

    // ─── Track mouse movement & create particle trail ───────────────
    let particleTrailTimer = null;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create particle trail with throttling
        clearTimeout(particleTrailTimer);
        particleTrailTimer = setTimeout(() => {
            const distance = Math.hypot(mouseX - lastMouseX, mouseY - lastMouseY);
            if (distance > 6) {
                const particleType = (document.body.classList.contains('cursor-link') ||
                                      document.body.classList.contains('cursor-button') ||
                                      document.body.classList.contains('cursor-hover')) ? 'purple' : 'cyan';
                createParticle(mouseX, mouseY, particleType);
                lastMouseX = mouseX;
                lastMouseY = mouseY;
            }
        }, 20);
    });

    // ─── Enhanced hover effect with element type detection ──────────
    const linkSelector = 'a, .nav-item';
    const buttonSelector = 'button, .btn-primary, .btn-secondary, .tab-btn';
    const cardSelector = '.skill-card-creative, .cert-card, .project-card, .about-highlight-item';
    const interactives = `${linkSelector}, ${buttonSelector}, ${cardSelector}`;
    
    const attachHoverListeners = () => {
        document.querySelectorAll(interactives).forEach(el => {
            // Determine element type
            el.addEventListener('mouseenter', function(e) {
                const isLink = this.matches(linkSelector);
                const isButton = this.matches(buttonSelector);
                
                document.body.classList.remove('cursor-link', 'cursor-button', 'cursor-hover');
                
                if (isLink) {
                    document.body.classList.add('cursor-link');
                    createParticle(mouseX, mouseY, 'purple');
                } else if (isButton) {
                    document.body.classList.add('cursor-button');
                    createParticle(mouseX, mouseY, 'purple');
                } else {
                    document.body.classList.add('cursor-hover');
                    createParticle(mouseX, mouseY, 'purple');
                }
                
                // Scale the target element slightly
                if (this.matches(cardSelector)) {
                    this.style.transform = 'scale(1.02)';
                }
            });
            
            el.addEventListener('mouseleave', function() {
                document.body.classList.remove('cursor-hover', 'cursor-link', 'cursor-button');
                if (this.matches(cardSelector)) {
                    this.style.transform = '';
                }
            });
        });
    };
    
    // Attach hover listeners when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', attachHoverListeners);
    } else {
        attachHoverListeners();
    }
    
    // ─── Click burst effect ──────────────────────────────────────────
    document.addEventListener('mousedown', (e) => {
        document.body.classList.add('cursor-click');
        
        // Create burst particles
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const particleType = ['cyan', 'purple', 'alt'][Math.floor(Math.random() * 3)];
                createParticle(e.clientX, e.clientY, particleType);
            }, i * 25);
        }
    });
    
    document.addEventListener('mouseup', () => {
        document.body.classList.remove('cursor-click');
    });
    
    // ─── Hide cursor when leaving window ─────────────────────────────
    document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
        cursorDot.style.opacity = '1';
    });
    
    // Initial visibility
    cursorDot.style.display = 'block';
}
// ────────────────────────────────────────────────────────────────────────

// Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Select all elements with the fade-in-up class
    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // ─── Dynamic Footer Year ─────────────────────────────────────────
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    // ────────────────────────────────────────────────────────────────

    // ─── Hamburger Menu Toggle ───────────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('nav-links');
    const navItems  = document.querySelectorAll('.nav-item');

    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when any nav link is clicked
    navItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
    // ────────────────────────────────────────────────────────────────

    // Interactive Background Orbs Effect
    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');

    let mouseX = 0;
    let mouseY = 0;
    
    let orb1X = 0, orb1Y = 0;
    let orb2X = 0, orb2Y = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateOrbs() {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const offsetX = (mouseX - centerX) * 0.05;
        const offsetY = (mouseY - centerY) * 0.05;

        orb1X += (offsetX - orb1X) * 0.1;
        orb1Y += (offsetY - orb1Y) * 0.1;
        
        orb2X += (-offsetX - orb2X) * 0.1;
        orb2Y += (-offsetY - orb2Y) * 0.1;

        if (orb1) {
            orb1.style.transform = `translate(${orb1X}px, ${orb1Y}px)`;
        }
        if (orb2) {
            orb2.style.transform = `translate(${orb2X}px, ${orb2Y}px)`;
        }

        requestAnimationFrame(animateOrbs);
    }

    // ─── Skill Progress Bars Animation ─────────────────────────────
    const skillBars = document.querySelectorAll('.skill-progress-bar');
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width') || '0%';
                bar.style.width = width;
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.1 });
    
    skillBars.forEach(bar => skillObserver.observe(bar));

    // ─── Creative Skills Category Filtering ─────────────────────────
    const tabBtns = document.querySelectorAll('.tab-btn');
    const skillCards = document.querySelectorAll('.skill-card-creative');
    const skillsGrid = document.querySelector('.skills-grid-creative');
    const glassNav   = document.querySelector('.glass-nav');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Collect matching and non-matching cards
            const show = [];
            const hide = [];

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    show.push(card);
                } else {
                    hide.push(card);
                }
            });

            // Hide non-matching cards with smooth transition
            hide.forEach(card => {
                card.classList.add('filtered-out');
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95) translateY(-10px)';
                card.style.pointerEvents = 'none';
                
                // Remove display: none after transition completes to allow grid reorganization
                setTimeout(() => {
                    if (card.classList.contains('filtered-out')) {
                        card.style.display = 'none';
                    }
                }, 300);
            });

            // Show matching cards with staggered entrance from top
            show.forEach((card, idx) => {
                card.classList.remove('filtered-out');
                card.style.display = 'flex';
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95) translateY(20px)';
                card.style.pointerEvents = 'auto';

                // Force reflow to trigger transition
                void card.offsetHeight;

                // Stagger the entrance animation
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1) translateY(0)';
                }, idx * 50); // 50ms stagger per card
            });

            // Scroll smoothly to skills section
            setTimeout(() => {
                if (skillsGrid && window.innerWidth > 768) {
                    const navHeight = glassNav ? glassNav.offsetHeight : 80;
                    const gridPosition = skillsGrid.getBoundingClientRect().top + window.scrollY;
                    window.scrollTo({
                        top: gridPosition - navHeight - 30,
                        behavior: 'smooth'
                    });
                }
            }, 50);
        });
    });

    animateOrbs();

    // Initialize Canvas Background Manager
    const bgCanvasManager = new CanvasBackgroundManager('bg-canvas');

    // Theme selector elements
    const themeBtn = document.getElementById('theme-btn');
    const themeDropdown = document.getElementById('theme-dropdown');
    const themeOpts = document.querySelectorAll('.theme-opt');

    // Load saved theme
    const savedTheme = localStorage.getItem('portfolio-theme') || 'default';
    setTheme(savedTheme);

    // Toggle dropdown
    if (themeBtn && themeDropdown) {
        themeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = themeDropdown.classList.toggle('show');
            themeBtn.setAttribute('aria-expanded', isOpen);
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            themeDropdown.classList.remove('show');
            themeBtn.setAttribute('aria-expanded', 'false');
        });

        // Close dropdown on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                themeDropdown.classList.remove('show');
                themeBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Set theme handler
    function setTheme(themeId) {
        if (themeId === 'default') {
            document.body.removeAttribute('data-theme');
        } else {
            document.body.setAttribute('data-theme', themeId);
        }

        // Save to localStorage
        localStorage.setItem('portfolio-theme', themeId);

        // Update active class in dropdown options
        themeOpts.forEach(opt => {
            if (opt.getAttribute('data-theme-id') === themeId) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });

        // Update canvas theme if initialized
        if (typeof bgCanvasManager !== 'undefined' && bgCanvasManager) {
            bgCanvasManager.changeTheme(themeId);
        }
    }

    // Bind option click events
    themeOpts.forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.stopPropagation();
            const themeId = opt.getAttribute('data-theme-id');
            setTheme(themeId);
            if (themeDropdown) {
                themeDropdown.classList.remove('show');
            }
            if (themeBtn) {
                themeBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });
    // ────────────────────────────────────────────────────────────────
});

// ─── Creative Canvas Background Manager ─────────────────────────────
class CanvasBackgroundManager {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.currentTheme = 'default';
        this.particles = [];
        this.waves = [];
        this.shapes = [];
        this.shootingStars = [];
        this.width = 0;
        this.height = 0;
        this.mouseX = 0;
        this.mouseY = 0;
        this.mouseOnScreen = false;
        
        // Settings
        this.fps = 60;
        this.interval = 1000 / this.fps;
        this.lastTime = 0;
        this.animationId = null;
        this.isPaused = false;
        this.reducedMotion = false;

        this.init();
    }

    init() {
        // Handle accessibility
        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.reducedMotion = motionQuery.matches;
        motionQuery.addEventListener('change', (e) => {
            this.reducedMotion = e.matches;
            if (this.reducedMotion) {
                this.stopLoop();
                this.drawStaticFrame();
            } else {
                this.startLoop();
            }
        });

        this.resize();
        window.addEventListener('resize', () => this.resize());

        // Mouse tracking
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            this.mouseOnScreen = true;
        });

        document.addEventListener('mouseleave', () => {
            this.mouseOnScreen = false;
        });

        document.addEventListener('mouseenter', () => {
            this.mouseOnScreen = true;
        });

        // Tab Visibility API
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pause();
            } else {
                this.resume();
            }
        });

        // Start animation loop
        if (!this.reducedMotion) {
            this.startLoop();
        } else {
            this.drawStaticFrame();
        }
    }

    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
        // Re-initialize particles/waves on resize
        this.setupThemeData();
    }

    setupThemeData() {
        this.particles = [];
        this.waves = [];
        this.shapes = [];
        this.shootingStars = [];

        // Dynamic density based on screen size
        const area = this.width * this.height;
        
        if (this.currentTheme === 'default') {
            // Deep Navy Analytics — calm node network with ice-blue and indigo
            const particleCount = Math.min(110, Math.floor(area / 13000));
            for (let i = 0; i < particleCount; i++) {
                this.particles.push({
                    x: Math.random() * this.width,
                    y: Math.random() * this.height,
                    vx: (Math.random() - 0.5) * 0.35,
                    vy: (Math.random() - 0.5) * 0.35,
                    radius: Math.random() * 1.8 + 0.6,
                    // ~10% chance of being a binary digit
                    isBinary: Math.random() < 0.10,
                    char: Math.random() < 0.5 ? '0' : '1',
                    charAlpha: Math.random(),
                    charSpeed: 0.008 + Math.random() * 0.012,
                    charDir: Math.random() < 0.5 ? 1 : -1,
                    // each node is ice-blue or soft-indigo
                    color: Math.random() < 0.65 ? '#38bdf8' : '#818cf8'
                });
            }
        } else if (this.currentTheme === 'aurora') {
            // Midnight Forest — teal sine waves + mint rising sparks
            const waveCount = 3;
            for (let i = 0; i < waveCount; i++) {
                this.waves.push({
                    yOffset: this.height * (0.25 + i * 0.22),
                    amplitude: 45 + Math.random() * 35,
                    frequency: 0.0008 + i * 0.0004,
                    speed: 0.00015 + i * 0.00008,
                    color: i === 0
                        ? 'rgba(45, 212, 191, 0.055)'
                        : (i === 1 ? 'rgba(74, 222, 128, 0.04)' : 'rgba(45, 212, 191, 0.025)'),
                    phase: Math.random() * Math.PI * 2
                });
            }

            // Rising mint energy sparks
            const sparkCount = Math.min(38, Math.floor(area / 38000));
            for (let i = 0; i < sparkCount; i++) {
                this.particles.push({
                    x: Math.random() * this.width,
                    y: Math.random() * this.height,
                    vx: (Math.random() - 0.5) * 0.25,
                    vy: -(0.18 + Math.random() * 0.35),
                    radius: Math.random() * 1.4 + 0.6,
                    pulseSpeed: 0.018 + Math.random() * 0.025,
                    pulsePhase: Math.random() * Math.PI,
                    color: Math.random() < 0.6 ? '#2dd4bf' : '#4ade80'
                });
            }
        } else if (this.currentTheme === 'sunset') {
            // Dark Crimson — amber/pink twinkling starfield
            const starCount = Math.min(130, Math.floor(area / 10000));
            for (let i = 0; i < starCount; i++) {
                this.particles.push({
                    x: Math.random() * this.width,
                    y: Math.random() * this.height,
                    vx: -(0.04 + Math.random() * 0.04),
                    vy: -(0.04 + Math.random() * 0.04),
                    radius: Math.random() * 1.4 + 0.4,
                    alpha: Math.random(),
                    twinkleSpeed: 0.006 + Math.random() * 0.01,
                    // warm amber, soft pink, or near-white
                    color: Math.random() < 0.5 ? '#fb923c'
                         : (Math.random() < 0.5 ? '#f472b6' : '#fdf4e8')
                });
            }
        } else if (this.currentTheme === 'light') {
            // Light Minimalist — floating geometric shapes in blue/violet
            const ringCount = Math.min(12, Math.floor(area / 80000));
            for (let i = 0; i < ringCount; i++) {
                this.shapes.push({
                    x: Math.random() * this.width,
                    y: Math.random() * this.height,
                    vx: (Math.random() - 0.5) * 0.14,
                    vy: (Math.random() - 0.5) * 0.14,
                    baseRadius: 38 + Math.random() * 55,
                    radius: 38 + Math.random() * 55,
                    targetRadius: 38 + Math.random() * 55,
                    rot: Math.random() * Math.PI * 2,
                    rotSpeed: (Math.random() - 0.5) * 0.0018,
                    sides: Math.random() < 0.55 ? 0 : Math.floor(Math.random() * 3) + 3,
                    color: Math.random() < 0.5 ? 'rgba(37, 99, 235, 0.04)' : 'rgba(124, 58, 237, 0.04)',
                    borderColor: Math.random() < 0.5 ? 'rgba(37, 99, 235, 0.1)' : 'rgba(124, 58, 237, 0.1)',
                    pulse: Math.random() * Math.PI
                });
            }
        }
    }

    changeTheme(themeId) {
        const canvasEl = this.canvas;
        canvasEl.style.opacity = '0';
        setTimeout(() => {
            this.currentTheme = themeId;
            this.setupThemeData();
            canvasEl.style.opacity = '1';
            if (this.reducedMotion) {
                this.drawStaticFrame();
            }
        }, 300);
    }

    pause() {
        this.isPaused = true;
        this.stopLoop();
    }

    resume() {
        this.isPaused = false;
        if (!this.reducedMotion) {
            this.startLoop();
        }
    }

    startLoop() {
        if (this.animationId) return;
        const loop = (timestamp) => {
            this.animationId = requestAnimationFrame(loop);
            const delta = timestamp - this.lastTime;
            if (delta > this.interval) {
                this.lastTime = timestamp - (delta % this.interval);
                this.update();
                this.draw();
            }
        };
        this.lastTime = performance.now();
        this.animationId = requestAnimationFrame(loop);
    }

    stopLoop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    drawStaticFrame() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.setupThemeData();
        this.update();
        this.draw();
    }

    update() {
        if (this.currentTheme === 'default') {
            this.particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;

                if (this.mouseOnScreen) {
                    const dx = this.mouseX - p.x;
                    const dy = this.mouseY - p.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 150) {
                        const force = (150 - dist) / 150;
                        p.x += (dx / dist) * force * 0.4;
                        p.y += (dy / dist) * force * 0.4;
                    }
                }

                if (p.x < 0 || p.x > this.width) p.vx *= -1;
                if (p.y < 0 || p.y > this.height) p.vy *= -1;

                if (p.isBinary) {
                    p.charAlpha += p.charSpeed * p.charDir;
                    if (p.charAlpha > 0.8) {
                        p.charAlpha = 0.8;
                        p.charDir = -1;
                    } else if (p.charAlpha < 0.1) {
                        p.charAlpha = 0.1;
                        p.charDir = 1;
                        p.char = Math.random() < 0.5 ? '0' : '1';
                    }
                }
            });
        } 
        else if (this.currentTheme === 'aurora') {
            this.waves.forEach(w => {
                w.phase += w.speed;
            });

            this.particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.pulsePhase += p.pulseSpeed;

                if (p.y < -10) {
                    p.y = this.height + 10;
                    p.x = Math.random() * this.width;
                }
                if (p.x < 0 || p.x > this.width) p.vx *= -1;

                if (this.mouseOnScreen) {
                    const dx = this.mouseX - p.x;
                    const dy = this.mouseY - p.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 100) {
                        const force = (100 - dist) / 100;
                        p.x -= (dx / dist) * force * 0.8;
                        p.y -= (dy / dist) * force * 0.8;
                    }
                }
            });
        } 
        else if (this.currentTheme === 'sunset') {
            this.particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.alpha += p.twinkleSpeed;

                if (p.alpha > 1) {
                    p.alpha = 1;
                    p.twinkleSpeed *= -1;
                } else if (p.alpha < 0.1) {
                    p.alpha = 0.1;
                    p.twinkleSpeed *= -1;
                }

                if (p.x < -10) p.x = this.width + 10;
                if (p.y < -10) p.y = this.height + 10;

                if (this.mouseOnScreen) {
                    const dx = this.mouseX - p.x;
                    const dy = this.mouseY - p.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 120) {
                        const force = (120 - dist) / 120;
                        p.x -= (dx / dist) * force * 0.3;
                        p.y -= (dy / dist) * force * 0.3;
                    }
                }
            });

            if (Math.random() < 0.003 && this.shootingStars.length < 2) {
                this.shootingStars.push({
                    x: Math.random() * this.width * 0.8 + this.width * 0.1,
                    y: Math.random() * this.height * 0.4,
                    vx: 6 + Math.random() * 6,
                    vy: 2 + Math.random() * 2,
                    length: 40 + Math.random() * 60,
                    alpha: 1.0,
                    decay: 0.02 + Math.random() * 0.02
                });
            }

            this.shootingStars.forEach((star, index) => {
                star.x += star.vx;
                star.y += star.vy;
                star.alpha -= star.decay;
                if (star.alpha <= 0 || star.x > this.width || star.y > this.height) {
                    this.shootingStars.splice(index, 1);
                }
            });
        } 
        else if (this.currentTheme === 'light') {
            this.shapes.forEach(s => {
                s.x += s.vx;
                s.y += s.vy;
                s.rot += s.rotSpeed;
                s.pulse += 0.005;

                if (s.x < -100 || s.x > this.width + 100) s.vx *= -1;
                if (s.y < -100 || s.y > this.height + 100) s.vy *= -1;

                if (this.mouseOnScreen) {
                    const dx = this.mouseX - s.x;
                    const dy = this.mouseY - s.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 200) {
                        s.targetRadius = s.baseRadius * 1.35;
                    } else {
                        s.targetRadius = s.baseRadius + Math.sin(s.pulse) * 5;
                    }
                } else {
                    s.targetRadius = s.baseRadius + Math.sin(s.pulse) * 5;
                }

                s.radius += (s.targetRadius - s.radius) * 0.08;
            });
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        const themeStyles = getComputedStyle(document.body);
        const accentCyan = themeStyles.getPropertyValue('--accent-cyan').trim() || '#ff3366';
        const accentCyanRgb = themeStyles.getPropertyValue('--accent-cyan-rgb').trim() || '255, 51, 102';
        const accentPurpleRgb = themeStyles.getPropertyValue('--accent-purple-rgb').trim() || '255, 159, 28';

        if (this.currentTheme === 'default') {
            // Deep Navy Analytics — ice-blue nodes + indigo binary digits + connecting lines
            this.ctx.lineWidth = 0.5;

            // Draw connecting lines between nearby particles
            for (let i = 0; i < this.particles.length; i++) {
                for (let j = i + 1; j < this.particles.length; j++) {
                    const p1 = this.particles[i];
                    const p2 = this.particles[j];
                    const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
                    if (dist < 110) {
                        const alpha = (110 - dist) / 110 * 0.10;
                        this.ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                        this.ctx.beginPath();
                        this.ctx.moveTo(p1.x, p1.y);
                        this.ctx.lineTo(p2.x, p2.y);
                        this.ctx.stroke();
                    }
                }
            }

            // Draw particles
            this.particles.forEach(p => {
                if (p.isBinary) {
                    this.ctx.font = '9px monospace';
                    this.ctx.fillStyle = `rgba(129, 140, 248, ${p.charAlpha * 0.6})`;
                    this.ctx.fillText(p.char, p.x - 3, p.y + 3);
                } else {
                    this.ctx.fillStyle = p.color || '#38bdf8';
                    this.ctx.globalAlpha = 0.75;
                    this.ctx.beginPath();
                    this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                    this.ctx.fill();
                    this.ctx.globalAlpha = 1.0;
                }
            });

            // Mouse-to-nearest-particle lines
            if (this.mouseOnScreen) {
                this.particles.forEach(p => {
                    const dist = Math.hypot(this.mouseX - p.x, this.mouseY - p.y);
                    if (dist < 130) {
                        const alpha = (130 - dist) / 130 * 0.18;
                        this.ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                        this.ctx.lineWidth = 0.7;
                        this.ctx.beginPath();
                        this.ctx.moveTo(p.x, p.y);
                        this.ctx.lineTo(this.mouseX, this.mouseY);
                        this.ctx.stroke();
                    }
                });
            }
        } else if (this.currentTheme === 'aurora') {
            // Teal sine-wave fills
            this.waves.forEach((w) => {
                this.ctx.beginPath();
                this.ctx.moveTo(0, this.height);

                for (let x = 0; x <= this.width; x += 10) {
                    const sineY = Math.sin(x * w.frequency + w.phase) * w.amplitude;
                    const y = w.yOffset + sineY;
                    this.ctx.lineTo(x, y);
                }

                this.ctx.lineTo(this.width, this.height);
                this.ctx.closePath();

                const gradient = this.ctx.createLinearGradient(0, w.yOffset - w.amplitude, 0, this.height);
                gradient.addColorStop(0, w.color);
                gradient.addColorStop(0.5, 'rgba(74, 222, 128, 0.012)');
                gradient.addColorStop(1, 'rgba(0,0,0,0)');
                this.ctx.fillStyle = gradient;
                this.ctx.fill();
            });

            // Mint rising sparks with soft glow
            this.particles.forEach(p => {
                const alpha = 0.18 + Math.abs(Math.sin(p.pulsePhase)) * 0.55;
                this.ctx.beginPath();

                const glowGradient = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
                const rgb = p.color === '#2dd4bf' ? '45,212,191' : '74,222,128';
                glowGradient.addColorStop(0, `rgba(${rgb}, ${alpha})`);
                glowGradient.addColorStop(1, 'rgba(0,0,0,0)');

                this.ctx.fillStyle = glowGradient;
                this.ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
                this.ctx.fill();
            });
        } else if (this.currentTheme === 'sunset') {
            // Amber/pink twinkling starfield
            this.particles.forEach(p => {
                this.ctx.fillStyle = p.color;
                this.ctx.globalAlpha = p.alpha * 0.85;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                this.ctx.fill();
            });
            this.ctx.globalAlpha = 1.0;

            // Shooting stars with warm gradient trail
            this.shootingStars.forEach(star => {
                const trailGrad = this.ctx.createLinearGradient(
                    star.x, star.y,
                    star.x - (star.vx * star.length / 10),
                    star.y - (star.vy * star.length / 10)
                );
                trailGrad.addColorStop(0, `rgba(253, 244, 232, ${star.alpha})`);
                trailGrad.addColorStop(0.4, `rgba(251, 146, 60, ${star.alpha * 0.5})`);
                trailGrad.addColorStop(1, 'rgba(244, 114, 182, 0)');

                this.ctx.strokeStyle = trailGrad;
                this.ctx.lineWidth = 1.2;
                this.ctx.beginPath();
                this.ctx.moveTo(star.x, star.y);
                this.ctx.lineTo(
                    star.x - (star.vx * star.length / 20),
                    star.y - (star.vy * star.length / 20)
                );
                this.ctx.stroke();
            });
        } 
        else if (this.currentTheme === 'light') {
            this.ctx.lineWidth = 1.2;
            this.shapes.forEach(s => {
                this.ctx.fillStyle = s.color;
                this.ctx.strokeStyle = s.borderColor;

                this.ctx.beginPath();
                if (s.sides === 0) {
                    this.ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
                } else {
                    const angleStep = (Math.PI * 2) / s.sides;
                    for (let i = 0; i < s.sides; i++) {
                        const angle = i * angleStep + s.rot;
                        const px = s.x + Math.cos(angle) * s.radius;
                        const py = s.y + Math.sin(angle) * s.radius;
                        if (i === 0) this.ctx.moveTo(px, py);
                        else this.ctx.lineTo(px, py);
                    }
                    this.ctx.closePath();
                }

                this.ctx.fill();
                this.ctx.stroke();
            });
        }
    }
}
