// js/script.js

/**
 * script.js - Lógica del Frontend de AluPro
 * Contiene el código para el menú responsive, navbar dinámico, scroll suave y animaciones al hacer scroll.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ======== 1. NAVBAR DINÁMICO Y MENÚ MÓVIL ========
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    // Cambiar estilo de navbar al hacer scroll (Añade fondo sólido al bajar)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Abrir/cerrar menú móvil al pulsar la hamburguesa
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            // Prevenir scroll en el body cuando el menú está abierto por accesibilidad
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Cerrar menú móvil al hacer clic en cualquier enlace
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ======== 2. RESALTADO DE ENLACE ACTIVO ========
    const sections = document.querySelectorAll('section, header, footer');
    
    const highlightMenu = () => {
        let scrollPos = window.scrollY || document.documentElement.scrollTop;
        let isBottom = (window.innerHeight + window.scrollY) >= document.body.offsetHeight - 10;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100; // Ajuste para el sticky navbar
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            // Si el scroll está dentro de los límites de esta sección
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                links.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Forzar "Contacto" si se llega al final de la página (para pantallas altas donde el scroll no alcanza el offsetTop)
        if (isBottom) {
            links.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#contacto') {
                    link.classList.add('active');
                }
            });
        }
    };
    
    // Ejecutar highlight al hacer scroll
    window.addEventListener('scroll', highlightMenu);

    // ======== 3. ANIMACIONES AL HACER SCROLL (INTERSECTION OBSERVER) ========
    // Configuración del observador: el elemento aparece cuando un 15% del mismo asoma en pantalla
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Solo animamos una vez (descomentar para infinito)
            }
        });
    }, observerOptions);

    // Seleccionar elementos a animar
    const fadeElements = document.querySelectorAll('.fade-up, .fade-in, .stagger-item');
    fadeElements.forEach(el => {
        scrollObserver.observe(el);
    });
});
