document.addEventListener('DOMContentLoaded', () => {
    // ========================================= //
    // JS GLOBAL: LIGHTBOX (VISOR DE IMÁGENES)   //
    // ========================================= //
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');

    // Si no existe el lightbox en la página, no hace nada (evita errores)
    if (!lightbox) return;

    // MAGIA: Selecciona TODAS las imágenes del proyecto que tengan la clase 'lightbox-trigger'
    const galleryImages = document.querySelectorAll('.lightbox-trigger');

    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src; 
            lightbox.classList.add('active'); 
            document.body.style.overflow = 'hidden'; 
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto'; 
    };

    closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // ==========================================
    // LÓGICA DEL CARRUSEL (Flechas en Móvil)
    // ==========================================
    const wrappers = document.querySelectorAll('.carousel-wrapper');

    wrappers.forEach(wrapper => {
        const prevBtn = wrapper.querySelector('.prev');
        const nextBtn = wrapper.querySelector('.next');
        const gallery = wrapper.querySelector('.posters-masonry, .guerry-gallery, .guerry-mockups, .masonry-gallery, .ilu-group-carousel');

        if (!gallery || !prevBtn || !nextBtn) return;

        // Desplaza 250px hacia la izquierda
        prevBtn.addEventListener('click', () => {
            gallery.scrollBy({ left: -250, behavior: 'smooth' });
        });

        // Desplaza 250px hacia la derecha
        nextBtn.addEventListener('click', () => {
            gallery.scrollBy({ left: 250, behavior: 'smooth' });
        });
    });

    // ==========================================
    // LÓGICA DEL MENÚ MÓVIL (Hamburguesa)
    // ==========================================
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const navSidebar = document.querySelector('.nav-sidebar');
    const navOverlay = document.querySelector('.nav-overlay');
    // Seleccionamos todos los links para cerrar el menú al hacer clic en uno
    const navLinksItems = document.querySelectorAll('.nav-links a, .nav-contact-btn');

    if (hamburgerBtn) {
        // Función para abrir/cerrar el menú
        const toggleMenu = () => {
            hamburgerBtn.classList.toggle('active');
            navSidebar.classList.toggle('active');
            navOverlay.classList.toggle('active');
            
            // Bloquea el scroll de la página de fondo cuando el menú está abierto
            if (navSidebar.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
                document.documentElement.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
                document.documentElement.style.overflow = '';
            }
        };

        // Evento al tocar la hamburguesa
        hamburgerBtn.addEventListener('click', toggleMenu);
        
        // Evento al tocar la parte oscura (cierra el menú)
        navOverlay.addEventListener('click', toggleMenu);

        // Evento para que el menú se cierre cuando seleccionas una sección
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                if (navSidebar.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }
});
