/* Sélectionne les éléments */
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const toggleIcon = mobileToggle.querySelector('i');

/* Gère le basculement du menu mobile */
mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');

    // Change l'icône : burger → croix
    if (mobileMenu.classList.contains('active')) {
        toggleIcon.classList.replace('fa-bars', 'fa-times');
    } else {
        toggleIcon.classList.replace('fa-times', 'fa-bars');
    }
});

/* Fermer le menu lors du clic sur un lien */
document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        toggleIcon.classList.replace('fa-times', 'fa-bars');
    });
});

/* Fermer lors du redimensionnement */
window.addEventListener('resize', () => {
    if (window.innerWidth > 992) {
        mobileMenu.classList.remove('active');
        toggleIcon.classList.replace('fa-times', 'fa-bars');
    }
});

/* Fermer le menu mobile lors du clic à l'extérieur */
document.addEventListener('click', function (event) {
    const nav = document.querySelector('.nav');

    /* Vérifier si le clic est à l'extérieur de toute la navigation */
    if (!nav.contains(event.target) && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        toggleIcon.classList.replace('fa-times', 'fa-bars');
        mobileToggle.setAttribute('aria-expanded', 'false');
    }
});


/* Gestion du clavier pour l'accessibilité */
mobileToggle.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        mobileToggle.click();
    }
});

/* Fermer le menu avec la touche Escape */
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        toggleIcon.classList.replace('fa-times', 'fa-bars');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.focus(); /* Remettre le focus sur le bouton */
    }
});

document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    const sections = document.querySelectorAll('section[id]');

    // Fonction pour mettre à jour le lien actif
    function updateActiveLink() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100; // Ajustement pour navbar fixe
            const sectionHeight = section.offsetHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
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

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });

            // Mettre à jour l'active immédiatement
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Écoute le scroll pour mettre à jour l'active
    window.addEventListener('scroll', updateActiveLink);

    // Initialiser au chargement
    updateActiveLink();
});