// ===== NAVIGATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎵 Sitio del artista Techno cargado');
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });
    }
    
    // Play button functionality
    document.querySelectorAll('.play-btn').forEach(button => {
        button.addEventListener('click', function() {
            const trackTitle = this.closest('.track-card').querySelector('.track-title').textContent;
            alert(`🎧 Reproduciendo: ${trackTitle}`);
            this.innerHTML = '<i class="fas fa-pause"></i>';
        });
    });
    
    // Video play functionality
    document.querySelector('.video-placeholder').addEventListener('click', function() {
        alert('🎬 Reproduciendo short film: "RESONANCIA ANALÓGICA"');
        const playIcon = this.querySelector('.play-overlay i');
        playIcon.className = 'fas fa-pause-circle';
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('📧 Mensaje enviado. ¡Gracias por contactar!');
            this.reset();
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input').value;
            alert(`✅ Suscrito correctamente con: ${email}`);
            this.reset();
        });
    }
    
    // Update active nav on scroll
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + 100;
        
        document.querySelectorAll('section[id]').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Buy ticket buttons
    document.querySelectorAll('.btn-ticket').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const showTitle = this.closest('.show-card').querySelector('.show-title').textContent;
            alert(`🎟️ Redirigiendo a compra de entradas para: ${showTitle}`);
        });
    });
    
    // Social links
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('h4').textContent;
            alert(`🔗 Redirigiendo a ${platform} (simulación)`);
        });
    });
    
    // Add visual effects on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements to animate
    document.querySelectorAll('.track-card, .show-card, .social-link, .video-player').forEach(el => {
        observer.observe(el);
    });
});