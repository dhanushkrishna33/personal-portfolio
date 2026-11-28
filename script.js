document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. MOBILE MENU NAVIGATION TOGGLER
    // ==========================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

    // Close menu when clicking any nav item
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // ==========================================
    // 2. HEADER SCROLL SHADOW & SIZING EFFECTS
    // ==========================================
    const header = document.querySelector('.header');
    
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Run initially in case page loaded pre-scrolled

    // ==========================================
    // 3. ACTIVE LINK VIEWPORT SCROLL HIGHLIGHTING
    // ==========================================
    const sections = document.querySelectorAll('section');
    
    const highlightActiveNav = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Highlight when section is 1/3 inside the viewport
            if (pageYOffset >= (sectionTop - sectionHeight / 3.5)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').substring(1) === current) {
                a.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', highlightActiveNav);
    highlightActiveNav();

    // ==========================================
    // 4. VIEWPORT REVEAL SCROLL ANIMATION
    // ==========================================
    const revealElements = document.querySelectorAll('.timeline-item, .skill-card, .college-card, .about-content');

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                element.classList.add('show');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger initial check on mount

    // ==========================================
    // 5. ROLE TYPEWRITER EFFECT
    // ==========================================
    const typingTextElement = document.getElementById('typing-text');
    if (typingTextElement) {
        const phrases = ["Java & C++ Developer", "Python Programmer", "Front-End Craftsman", "IoT Enthusiast"];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function typeEffect() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                typingTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40;
            } else {
                typingTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 80;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typeSpeed = 2200; // Pause at end of text
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 400; // Pause before typing next word
            }

            setTimeout(typeEffect, typeSpeed);
        }
        typeEffect();
    }

    // ==========================================
    // 6. CLICK TO COPY EMAIL UTILITY
    // ==========================================
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation(); // Avoid triggering standard mailto link
            
            const email = 'dhanushkrishnauppuluru07@gmail.com';
            navigator.clipboard.writeText(email).then(() => {
                const originalHTML = copyEmailBtn.innerHTML;
                copyEmailBtn.innerHTML = '<i class="fas fa-check" style="color: #55b85d;"></i>';
                
                // Show floating tooltip
                const tooltip = document.createElement('span');
                tooltip.textContent = 'Email Copied!';
                tooltip.style.position = 'absolute';
                tooltip.style.background = '#d4a373';
                tooltip.style.color = '#14110f';
                tooltip.style.padding = '5px 10px';
                tooltip.style.borderRadius = '4px';
                tooltip.style.fontSize = '0.8rem';
                tooltip.style.fontWeight = 'bold';
                tooltip.style.fontFamily = 'Outfit, sans-serif';
                tooltip.style.top = `${e.pageY - 40}px`;
                tooltip.style.left = `${e.pageX - 50}px`;
                tooltip.style.zIndex = '1000';
                tooltip.style.transition = 'opacity 0.3s ease';
                document.body.appendChild(tooltip);
                
                setTimeout(() => {
                    tooltip.style.opacity = '0';
                    setTimeout(() => tooltip.remove(), 300);
                    copyEmailBtn.innerHTML = originalHTML;
                }, 1500);
            }).catch(err => {
                console.error('Could not copy text: ', err);
            });
        });
    }

    // ==========================================
    // 7. HIGH-FIDELITY GOLD PARTICLES NETWORK CANVAS
    // ==========================================
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let mouse = { x: null, y: null, radius: 150 };
        
        let lastScrollY = window.scrollY;
        let scrollSpeed = 0;

        function initCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;

            // Generate clean particle count proportional to viewport size
            const particleDensity = 0.00005; // lower values = fewer particles
            const count = Math.min(Math.floor(width * height * particleDensity), 90);
            
            particles = [];
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        }

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.radius = Math.random() * 2 + 1;
                
                // Horizontal drifting speed
                this.vx = (Math.random() - 0.5) * 0.45;
                // Vertical drifting speed
                this.vy = (Math.random() - 0.5) * 0.45;
                
                this.baseVy = this.vy;
            }

            update() {
                // Apply subtle vertical upward drift when scrolling
                if (scrollSpeed !== 0) {
                    this.y -= scrollSpeed * 0.12;
                }

                this.x += this.vx;
                this.y += this.vy;

                // Loop particles around boundaries smoothly
                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;

                // Mouse push attraction / repulsion
                if (mouse.x != null && mouse.y != null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < mouse.radius) {
                        let force = (mouse.radius - dist) / mouse.radius;
                        // Push slightly away
                        this.x -= dx / dist * force * 1.5;
                        this.y -= dy / dist * force * 1.5;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(200, 122, 83, 0.65)'; // Rich bronze particles
                ctx.fill();
            }
        }

        function drawConnections() {
            const maxDistance = 115;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < maxDistance) {
                        // Fade line opacity based on distance
                        const alpha = (1 - dist / maxDistance) * 0.14;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(200, 122, 83, ${alpha * 1.3})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);

            // Calculate scroll speed for dynamic vertical draft
            const currentScrollY = window.scrollY;
            scrollSpeed = currentScrollY - lastScrollY;
            lastScrollY = currentScrollY;

            // Decay scrollSpeed back to 0 smoothly
            scrollSpeed *= 0.95;

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            drawConnections();
            requestAnimationFrame(animateCanvas);
        }

        // Window resize hook
        window.addEventListener('resize', () => {
            initCanvas();
        });

        // Mouse move hooks
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Initialize and fire!
        initCanvas();
        animateCanvas();
    }

    // ==========================================
    // 8. PROJECT FILTERS
    // ==========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.filter;
            projectCards.forEach(card => {
                const show = f === 'all' || card.dataset.cat.split(' ').includes(f);
                card.style.display = show ? '' : 'none';
            });
        });
    });

});
