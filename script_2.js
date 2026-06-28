/* ==========================================
   PORTFOLIO WEBSITE — JavaScript (Single Page)
   ========================================== */

// ===== ENTER SITE (splash → reveal) =====
function enterSite() {
    var splash = document.getElementById('splashOverlay');
    var site = document.getElementById('siteWrapper');
    var audio = document.getElementById('bgMusic');

    if (splash) { splash.classList.add('hidden'); }
    if (site) { site.classList.add('revealed'); }

    // Play music (user interaction = autoplay allowed)
    if (audio) {
        audio.muted = false;
        var playPromise = audio.play();
        if (playPromise && playPromise.catch) {
            playPromise.catch(function() {});
        }
    }
}

// ===== SOUND TOGGLE =====
function toggleSound() {
    var audio = document.getElementById('bgMusic');
    var icon = document.getElementById('soundIcon');
    var toggle = document.getElementById('soundToggle');
    if (!audio) return;
    if (audio.muted) {
        audio.muted = false;
        if (icon) { icon.innerHTML = '&#128266;'; }
        if (toggle) { toggle.classList.remove('muted'); }
    } else {
        audio.muted = true;
        if (icon) { icon.innerHTML = '&#128263;'; }
        if (toggle) { toggle.classList.add('muted'); }
    }
}

// ===== MOBILE MENU =====
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('open');
}

// ===== NAVBAR SCROLL + SCROLLSPY =====
window.addEventListener('scroll', function() {
    var navbar = document.querySelector('.navbar');
    var scrollTop = document.getElementById('scrollTopBtn');
    if (navbar) {
        if (window.scrollY > 50) { navbar.classList.add('scrolled'); }
        else { navbar.classList.remove('scrolled'); }
    }
    if (scrollTop) {
        if (window.scrollY > 400) { scrollTop.classList.add('visible'); }
        else { scrollTop.classList.remove('visible'); }
    }
    // Scrollspy — highlight active nav link
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-links a');
    var scrollPos = window.scrollY + 120;
    for (var i = 0; i < sections.length; i++) {
        var top = sections[i].offsetTop;
        var height = sections[i].offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
            for (var j = 0; j < navLinks.length; j++) {
                navLinks[j].classList.remove('active');
            }
            var activeLink = document.querySelector('.nav-links a[href="#' + sections[i].id + '"]');
            if (activeLink) { activeLink.classList.add('active'); }
        }
    }
});

// ===== SCROLL TO TOP =====
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== LIGHTBOX =====
function openLightbox(src) {
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    if (lightbox && lightboxImg) {
        lightboxImg.src = src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}
function closeLightbox() {
    var lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== DOWNLOAD PHOTO =====
function downloadPhoto(src, name) {
    var a = document.createElement('a');
    a.href = src;
    a.download = name || 'photo';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// ===== SKILL BAR ANIMATION =====
function animateSkillBars() {
    var skillBars = document.querySelectorAll('.skill-bar-fill');
    var observer = new IntersectionObserver(function(entries) {
        for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
                entries[i].target.style.width = entries[i].target.getAttribute('data-width');
            }
        }
    }, { threshold: 0.5 });
    for (var j = 0; j < skillBars.length; j++) { observer.observe(skillBars[j]); }
}

// ===== FADE IN ON SCROLL =====
function animateOnScroll() {
    var elements = document.querySelectorAll('.card, .family-polaroid, .masonry-item, .timeline-item, .video-card, .audio-card, .cert-card');
    var observer = new IntersectionObserver(function(entries) {
        for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
                entries[i].target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }
        }
    }, { threshold: 0.1 });
    for (var j = 0; j < elements.length; j++) {
        elements[j].style.opacity = '0';
        observer.observe(elements[j]);
    }
}

// ===== DYNAMIC PARTICLES =====
function generateDynamicParticles() {
    var container = document.querySelector('.hero .particles-container');
    if (!container) return;
    for (var i = 0; i < 8; i++) {
        var p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.width = (Math.random() * 10 + 4) + 'px';
        p.style.height = p.style.width;
        p.style.animationDuration = (Math.random() * 8 + 10) + 's';
        p.style.animationDelay = (Math.random() * 5) + 's';
        p.style.opacity = (Math.random() * 0.4 + 0.3);
        container.appendChild(p);
    }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
    animateSkillBars();
    animateOnScroll();
    generateDynamicParticles();
});

// Close lightbox on Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeLightbox();
});