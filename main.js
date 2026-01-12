// Main JavaScript for MAKAUT BCA Portal

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-bars');
            this.querySelector('i').classList.toggle('fa-times');
        });
    }
    
    // Toggle Module Visibility
    const toggleButtons = document.querySelectorAll('.toggle-modules');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modulesContainer = this.closest('.subject-card').querySelector('.modules-container');
            const icon = this.querySelector('i');
            
            modulesContainer.classList.toggle('active');
            
            if (modulesContainer.classList.contains('active')) {
                this.innerHTML = 'Hide Modules <i class="fas fa-chevron-up"></i>';
            } else {
                this.innerHTML = 'Show Modules <i class="fas fa-chevron-down"></i>';
            }
        });
    });
    
    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update Active Nav Link on Scroll
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.main-nav a');
    
    function updateActiveNavLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Back to Top Button
    const backToTopBtn = document.getElementById('backToTop');
    
    function toggleBackToTop() {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    }
    
    window.addEventListener('scroll', toggleBackToTop);
    toggleBackToTop(); // Initial check
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Feedback Buttons
    const feedbackBtns = document.querySelectorAll('.feedback-btn');
    
    feedbackBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const isYes = this.classList.contains('yes');
            
            // Visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Show thank you message
            const feedbackMessage = isYes ? 
                'Thank you! We\'re glad this portal is helpful.' : 
                'Thank you for your feedback. We\'ll work on improvements.';
            
            alert(feedbackMessage);
        });
    });
    
    // Submit Suggestion
    const submitBtn = document.querySelector('.submit-btn');
    const suggestionTextarea = document.querySelector('textarea');
    
    if (submitBtn && suggestionTextarea) {
        submitBtn.addEventListener('click', function() {
            if (suggestionTextarea.value.trim() === '') {
                alert('Please enter your suggestion before submitting.');
                return;
            }
            
            // In a real app, this would send data to a server
            this.textContent = 'Submitted!';
            this.style.background = 'var(--success)';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Submit Suggestion';
                this.style.background = 'var(--primary)';
                this.disabled = false;
                suggestionTextarea.value = '';
            }, 3000);
        });
    }
    
    // Initialize Chart.js for Progress Chart
    const progressChart = document.getElementById('progressChart');
    
    if (progressChart) {
        const ctx = progressChart.getContext('2d');
        
        // Get computed style values for colors
        const style = getComputedStyle(document.documentElement);
        const primary = style.getPropertyValue('--primary').trim();
        const secondary = style.getPropertyValue('--secondary').trim();
        const accent = style.getPropertyValue('--accent').trim();
        const success = style.getPropertyValue('--success').trim();
        
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Theory', 'Practical', 'Projects', 'Case Studies', 'Exams', 'Assignments'],
                datasets: [{
                    label: 'Advanced Java',
                    data: [85, 70, 60, 50, 75, 80],
                    borderColor: '#e44d26',
                    backgroundColor: 'rgba(228, 77, 38, 0.2)',
                    pointBackgroundColor: '#e44d26'
                }, {
                    label: 'Unix & Shell',
                    data: [60, 50, 30, 40, 65, 55],
                    borderColor: '#333333',
                    backgroundColor: 'rgba(51, 51, 51, 0.2)',
                    pointBackgroundColor: '#333333'
                }, {
                    label: 'Networking',
                    data: [30, 20, 10, 15, 40, 25],
                    borderColor: '#0d6efd',
                    backgroundColor: 'rgba(13, 110, 253, 0.2)',
                    pointBackgroundColor: '#0d6efd'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: {
                            display: true
                        },
                        suggestedMin: 0,
                        suggestedMax: 100
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Simulate Progress Bar Animations
    const progressBars = document.querySelectorAll('.progress-fill, .layer-progress');
    
    function animateProgressBars() {
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            
            setTimeout(() => {
                bar.style.width = width;
            }, 300);
        });
    }
    
    // Animate on first load
    setTimeout(animateProgressBars, 500);
    
    // Add Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Animate progress bars in the section
                const progressBars = entry.target.querySelectorAll('.progress-fill, .layer-progress');
                progressBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 300);
                });
            }
        });
    }, observerOptions);
    
    // Observe all sections
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Load modules by default for the first subject
    const firstSubject = document.querySelector('.subject-card');
    if (firstSubject) {
        firstSubject.querySelector('.modules-container').classList.add('active');
        firstSubject.querySelector('.toggle-modules').innerHTML = 'Hide Modules <i class="fas fa-chevron-up"></i>';
    }
});