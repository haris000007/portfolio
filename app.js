// Enhanced Portfolio JavaScript - Fixed Navigation and Improved Functionality

class PortfolioApp {
    constructor() {
        this.init();
        this.bindEvents();
    }

    init() {
        this.setupNavigation();
        this.setupHeroAnimations();
        this.setupScrollAnimations();
        this.setupSkillsSystem();
        this.setupProjectsSystem();
        this.setupContactForm();
        this.setupParallaxEffects();
        this.setupMobileMenu();
        this.setupPerformanceOptimizations();
    }

    bindEvents() {
        window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 10));
        window.addEventListener('resize', this.debounce(this.handleResize.bind(this), 250));
        document.addEventListener('visibilitychange', this.handleVisibilityChange.bind(this));
    }

    // Fixed Navigation System
    setupNavigation() {
        const nav = document.querySelector('.nav');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');

        // Enhanced smooth scrolling for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 120;
                    this.smoothScrollTo(offsetTop);
                    
                    // Update active link immediately
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            });
        });

        // Update active navigation link on scroll
        this.updateActiveNavLink = () => {
            const scrollY = window.pageYOffset + 200; // Add offset for better detection
            
            let activeSection = null;
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    activeSection = section.getAttribute('id');
                }
            });

            if (activeSection) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeSection}`) {
                        link.classList.add('active');
                    }
                });
            }
        };

        // Navigation scroll effect
        this.handleNavScroll = () => {
            if (window.scrollY > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        };
    }

    // Hero Section Animations
    setupHeroAnimations() {
        this.setupTypingAnimation();
        this.setupStatsCounter();
        this.setupHeroElementAnimations();
    }

    setupTypingAnimation() {
        const typingElement = document.querySelector('.typing-text');
        if (!typingElement) return;

        const phrases = [
            'Full Stack Developer',
            'UI/UX Designer', 
            'Creative Technologist',
            'Problem Solver',
            'Innovation Catalyst'
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        const typeText = () => {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                typingSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingSpeed = 500;
            }

            setTimeout(typeText, typingSpeed);
        };

        // Start typing animation after a short delay
        setTimeout(typeText, 1000);
    }

    setupStatsCounter() {
        const statNumbers = document.querySelectorAll('.stat-number');
        let hasAnimated = false;

        const animateStats = () => {
            if (hasAnimated) return;

            statNumbers.forEach((stat, index) => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                setTimeout(() => {
                    const counter = setInterval(() => {
                        current += increment;
                        const displayValue = Math.floor(current);
                        
                        if (current >= target) {
                            // Add suffixes based on data
                            if (target === 200) {
                                stat.textContent = target + '+';
                            } else if (target === 85) {
                                stat.textContent = target + '+';
                            } else {
                                stat.textContent = target;
                            }
                            clearInterval(counter);
                        } else {
                            stat.textContent = displayValue;
                        }
                    }, 16);
                }, index * 200);
            });

            hasAnimated = true;
        };

        // Trigger animation when hero section is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                }
            });
        }, { threshold: 0.3 });

        const heroStats = document.querySelector('.hero-stats');
        if (heroStats) {
            observer.observe(heroStats);
        }
    }

    setupHeroElementAnimations() {
        // Animate hero elements on load with better timing
        const heroElements = [
            { selector: '.hero-greeting', delay: 200 },
            { selector: '.hero-title', delay: 400 },
            { selector: '.hero-subtitle', delay: 600 },
            { selector: '.hero-description', delay: 800 },
            { selector: '.hero-stats', delay: 1000 },
            { selector: '.hero-actions', delay: 1200 },
            { selector: '.hero-socials', delay: 1400 }
        ];

        heroElements.forEach((item, index) => {
            const element = document.querySelector(item.selector);
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    element.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, item.delay);
            }
        });

        // Tech icons enhanced interactions
        const techIcons = document.querySelectorAll('.tech-icon');
        techIcons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'scale(1.3) rotate(15deg)';
                icon.style.filter = 'drop-shadow(0 10px 20px rgba(255, 255, 255, 0.3))';
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.filter = 'none';
            });
        });
    }

    // Enhanced Scroll Animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Trigger specific animations based on element type
                    if (entry.target.classList.contains('skill-card')) {
                        this.animateSkillBar(entry.target);
                    }
                    
                    if (entry.target.classList.contains('project-card')) {
                        this.animateProjectCard(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Add fade-in class and observe elements with better staggering
        const animateElements = document.querySelectorAll(
            '.skill-card, .project-card, .contact-card, .section-header'
        );
        
        animateElements.forEach((el, index) => {
            el.classList.add('fade-in');
            // Staggered animation delays
            el.style.transitionDelay = `${Math.min(index * 0.1, 1)}s`;
            observer.observe(el);
        });
    }

    animateSkillBar(skillCard) {
        const progressBar = skillCard.querySelector('.level-progress');
        if (progressBar) {
            const level = progressBar.getAttribute('data-level');
            setTimeout(() => {
                progressBar.style.width = level + '%';
            }, 500); // Increased delay for better effect
        }
    }

    animateProjectCard(projectCard) {
        const completionBar = projectCard.querySelector('.completion-progress');
        if (completionBar) {
            const currentWidth = completionBar.style.width;
            if (currentWidth) {
                setTimeout(() => {
                    completionBar.style.transition = 'width 1s ease-out';
                    completionBar.style.width = currentWidth;
                }, 300);
            }
        }
    }

    // Enhanced Skills System
    setupSkillsSystem() {
        const filterButtons = document.querySelectorAll('.skill-filter-btn');
        const skillCards = document.querySelectorAll('.skill-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const category = button.getAttribute('data-category');
                
                // Update active filter button with better animation
                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.style.transform = 'scale(1)';
                });
                button.classList.add('active');
                button.style.transform = 'scale(1.05)';
                
                // Filter and animate skills
                this.filterSkills(category, skillCards);
            });
        });

        // Enhanced skill card interactions
        skillCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const icon = card.querySelector('.skill-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.3) rotate(10deg)';
                    icon.style.filter = 'drop-shadow(0 5px 15px rgba(255, 255, 255, 0.3))';
                }
                
                card.style.transform = 'translateY(-8px) scale(1.02)';
                card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
            });

            card.addEventListener('mouseleave', () => {
                const icon = card.querySelector('.skill-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                    icon.style.filter = 'none';
                }
                
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = 'none';
            });
        });
    }

    filterSkills(category, skillCards) {
        skillCards.forEach((card, index) => {
            const cardCategory = card.getAttribute('data-category');
            const shouldShow = category === 'all' || cardCategory === category;
            
            setTimeout(() => {
                if (shouldShow) {
                    card.classList.remove('hidden');
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1)';
                    card.style.pointerEvents = 'auto';
                } else {
                    card.classList.add('hidden');
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px) scale(0.9)';
                    card.style.pointerEvents = 'none';
                }
            }, index * 50);
        });
    }

    // Enhanced Projects System  
    setupProjectsSystem() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                
                // Update active filter button
                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.style.transform = 'scale(1)';
                });
                button.classList.add('active');
                button.style.transform = 'scale(1.05)';
                
                // Filter and animate projects
                this.filterProjects(filter, projectCards);
            });
        });

        // Project expand functionality
        const expandButtons = document.querySelectorAll('.project-expand');
        expandButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const projectId = button.getAttribute('data-project');
                this.showProjectDetails(projectId);
            });
        });

        // Enhanced project card interactions
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const icon = card.querySelector('.project-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.2) rotate(5deg)';
                    icon.style.filter = 'drop-shadow(0 10px 20px rgba(255, 255, 255, 0.3))';
                }
                
                card.style.transform = 'translateY(-15px) scale(1.02)';
                card.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.4)';
            });

            card.addEventListener('mouseleave', () => {
                const icon = card.querySelector('.project-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                    icon.style.filter = 'none';
                }
                
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = 'none';
            });
        });
    }

    filterProjects(filter, projectCards) {
        projectCards.forEach((card, index) => {
            const category = card.getAttribute('data-category');
            const shouldShow = filter === 'all' || category === filter;
            
            setTimeout(() => {
                if (shouldShow) {
                    card.classList.remove('hidden');
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                    card.style.pointerEvents = 'auto';
                } else {
                    card.classList.add('hidden');
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    card.style.pointerEvents = 'none';
                }
            }, index * 100);
        });
    }

    showProjectDetails(projectId) {
        // Enhanced project details notification
        const projectData = {
            1: "Next-Gen E-Commerce Platform: Revolutionary platform with AI-powered recommendations, real-time analytics, and microservices architecture. Features include intelligent product suggestions, advanced inventory management, and seamless payment processing.",
            2: "Smart Task Management Suite: ML-driven productivity platform with priority suggestions, team collaboration tools, and advanced analytics. Includes real-time synchronization, intelligent notifications, and progress tracking.",
            3: "Enterprise Analytics Dashboard: Comprehensive business intelligence platform with real-time data visualization, predictive analytics, and customizable reporting for enterprise clients."
        };
        
        const details = projectData[projectId] || `Project ${projectId} details`;
        this.showNotification(details, 'info');
    }

    // Enhanced Contact Form System
    setupContactForm() {
        const form = document.getElementById('contactForm');
        const formControls = document.querySelectorAll('.form-control');
        
        if (!form) return;

        // Enhanced form interactions
        formControls.forEach(control => {
            // Focus animations
            control.addEventListener('focus', () => {
                control.parentElement.classList.add('focused');
                this.animateFormField(control, 'focus');
            });
            
            control.addEventListener('blur', () => {
                if (!control.value.trim()) {
                    control.parentElement.classList.remove('focused');
                }
                this.animateFormField(control, 'blur');
            });

            // Real-time validation with better feedback
            control.addEventListener('input', () => {
                this.validateField(control);
                
                // Keep label up if there's content
                if (control.value.trim()) {
                    control.parentElement.classList.add('focused');
                }
            });
            
            // Initial check for pre-filled fields
            if (control.value.trim()) {
                control.parentElement.classList.add('focused');
            }
        });

        // Enhanced form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate all fields before submission
            let isFormValid = true;
            formControls.forEach(control => {
                if (!this.validateField(control)) {
                    isFormValid = false;
                }
            });
            
            if (isFormValid) {
                this.handleFormSubmission(form);
            } else {
                this.showNotification('Please fill in all required fields correctly.', 'error');
            }
        });
    }

    animateFormField(field, action) {
        const underline = field.parentElement.querySelector('.form-underline');
        if (underline) {
            if (action === 'focus') {
                underline.style.width = '100%';
            } else if (action === 'blur' && !field.value.trim()) {
                underline.style.width = '0%';
            }
        }
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type;
        let isValid = true;
        
        if (fieldType === 'email') {
            isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        } else {
            isValid = value.length > 0;
        }
        
        // Visual feedback
        if (isValid) {
            field.style.borderBottomColor = 'var(--color-success)';
        } else {
            field.style.borderBottomColor = 'var(--color-error)';
        }
        
        return isValid;
    }

    async handleFormSubmission(form) {
        const submitButton = form.querySelector('.btn--submit');
        const btnText = submitButton.querySelector('.btn-text');
        const btnLoading = submitButton.querySelector('.btn-loading');
        const btnSuccess = submitButton.querySelector('.btn-success');
        
        // Show loading state
        btnText.style.opacity = '0';
        btnLoading.style.opacity = '1';
        submitButton.disabled = true;
        submitButton.style.pointerEvents = 'none';
        
        // Simulate form processing
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Show success state
        btnLoading.style.opacity = '0';
        btnSuccess.style.opacity = '1';
        
        // Reset form and show notification
        setTimeout(() => {
            btnSuccess.style.opacity = '0';
            btnText.style.opacity = '1';
            submitButton.disabled = false;
            submitButton.style.pointerEvents = 'auto';
            form.reset();
            
            // Clear field states
            const formControls = form.querySelectorAll('.form-control');
            formControls.forEach(control => {
                control.style.borderBottomColor = 'rgba(255, 255, 255, 0.2)';
                control.parentElement.classList.remove('focused');
            });
            
            this.showNotification('Message sent successfully! I\'ll get back to you soon. 🚀', 'success');
        }, 1500);
    }

    // Enhanced Parallax Effects
    setupParallaxEffects() {
        const parallaxElements = {
            shapes: document.querySelectorAll('.shape'),
            particles: document.querySelectorAll('.particle'),
            orbs: document.querySelectorAll('.orb'),
            floatingElements: document.querySelectorAll('.tech-icon')
        };

        this.handleParallax = () => {
            const scrolled = window.pageYOffset;
            
            // Animate background shapes with different speeds
            parallaxElements.shapes.forEach((shape, index) => {
                const speed = 0.1 + (index * 0.05);
                const yPos = scrolled * speed;
                shape.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
            
            // Animate floating elements
            parallaxElements.floatingElements.forEach((element, index) => {
                const speed = 0.05 + (index * 0.02);
                const yPos = scrolled * speed;
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
            
            // Update aurora effect based on scroll
            const aurora = document.querySelector('.aurora-bg');
            if (aurora) {
                const opacity = Math.max(0.2, 0.5 - (scrolled * 0.001));
                aurora.style.opacity = Math.min(opacity, 0.8);
            }
        };
    }

    // Enhanced Mobile Menu
    setupMobileMenu() {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        const hamburgerLines = document.querySelectorAll('.hamburger-line');
        
        if (!mobileToggle) return;

        mobileToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.contains('active');
            
            if (isOpen) {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
                this.animateHamburger(hamburgerLines, false);
                document.body.style.overflow = 'auto';
            } else {
                navLinks.classList.add('active');
                mobileToggle.classList.add('active');
                this.animateHamburger(hamburgerLines, true);
                document.body.style.overflow = 'hidden';
            }
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
                this.animateHamburger(hamburgerLines, false);
                document.body.style.overflow = 'auto';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
                this.animateHamburger(hamburgerLines, false);
                document.body.style.overflow = 'auto';
            }
        });
    }

    animateHamburger(lines, isOpen) {
        if (isOpen) {
            lines[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            lines[1].style.opacity = '0';
            lines[1].style.transform = 'translateX(20px)';
            lines[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            lines[0].style.transform = 'rotate(0) translate(0, 0)';
            lines[1].style.opacity = '1';
            lines[1].style.transform = 'translateX(0)';
            lines[2].style.transform = 'rotate(0) translate(0, 0)';
        }
    }

    // Performance Optimizations
    setupPerformanceOptimizations() {
        this.setupLazyLoading();
        this.setupAnimationOptimization();
        this.preloadAssets();
        this.optimizeScrollPerformance();
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => {
            img.classList.add('lazy');
            imageObserver.observe(img);
        });
    }

    setupAnimationOptimization() {
        // Pause animations when page is not visible
        document.addEventListener('visibilitychange', () => {
            const animatedElements = document.querySelectorAll('[class*="animate"], .shape, .particle, .orb');
            
            animatedElements.forEach(el => {
                if (document.hidden) {
                    el.style.animationPlayState = 'paused';
                } else {
                    el.style.animationPlayState = 'running';
                }
            });
        });
    }

    preloadAssets() {
        // Critical resource hints
        const preloadLinks = [
            'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap'
        ];
        
        preloadLinks.forEach(href => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = href;
            link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
        });
    }

    optimizeScrollPerformance() {
        // Use passive listeners for better scroll performance
        window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
        
        // Request animation frame for smooth animations
        let ticking = false;
        this.handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleNavScroll();
                    this.updateActiveNavLink();
                    this.handleParallax();
                    ticking = false;
                });
                ticking = true;
            }
        };
    }

    // Event Handlers
    handleScroll() {
        this.handleNavScroll();
        this.updateActiveNavLink();
        this.handleParallax();
    }

    handleResize() {
        this.updateParallaxElements();
    }

    handleVisibilityChange() {
        if (document.hidden) {
            document.body.classList.add('page-hidden');
        } else {
            document.body.classList.remove('page-hidden');
        }
    }

    updateParallaxElements() {
        const event = new CustomEvent('parallaxUpdate');
        document.dispatchEvent(event);
    }

    // Enhanced Utility Functions
    smoothScrollTo(targetPosition) {
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1000; // Increased duration for smoother effect
        let start = null;
        
        const animation = (currentTime) => {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = this.easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        };
        
        requestAnimationFrame(animation);
    }

    easeInOutCubic(t, b, c, d) {
        t /= d/2;
        if (t < 1) return c/2*t*t*t + b;
        t -= 2;
        return c/2*(t*t*t + 2) + b;
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Enhanced Notification System
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        
        const icons = {
            success: '✅',
            error: '❌',
            info: 'ℹ️'
        };
        
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${icons[type] || icons.info}</span>
                <span class="notification-text">${message}</span>
            </div>
        `;
        
        // Enhanced notification styles
        const colors = {
            success: 'var(--color-success)',
            error: 'var(--color-error)',
            info: 'var(--color-primary)'
        };
        
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: colors[type] || colors.info,
            color: 'white',
            padding: '16px 24px',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            zIndex: '10001',
            transform: 'translateX(400px)',
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            maxWidth: '400px',
            fontSize: '14px',
            fontWeight: '500'
        });
        
        // Notification content styles
        const content = notification.querySelector('.notification-content');
        Object.assign(content.style, {
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
        });
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove with enhanced timing
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 400);
        }, 5000);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
        new PortfolioApp();
    } else {
        // Initialize with reduced animations
        const app = new PortfolioApp();
        console.log('Reduced motion detected - optimized for accessibility');
        
        // Disable heavy animations
        document.body.classList.add('reduced-motion');
        const style = document.createElement('style');
        style.textContent = `
            .reduced-motion * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(style);
    }
});

// Handle page load completion
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger enhanced load animations
    const event = new CustomEvent('pageFullyLoaded');
    document.dispatchEvent(event);
    
    // Performance metrics
    if ('performance' in window) {
        const loadTime = performance.now();
        console.log(`Page loaded in ${Math.round(loadTime)}ms`);
    }
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PortfolioApp };
}