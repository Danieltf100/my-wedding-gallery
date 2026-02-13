/**
 * Main JavaScript Module
 * Integra Lenis, GSAP e Swiper para criar experiência fluida
 */

console.log('🚀 Initializing Pre-Wedding Gallery...');

// ===================================
// Configuração do Lenis (Smooth Scroll)
// ===================================
let lenis;

function initLenis() {
    console.log('🌊 Initializing Lenis smooth scroll...');
    
    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        smoothTouch: false, // Desabilitar em touch para melhor performance
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false
    });
    
    // Função de animação
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    
    requestAnimationFrame(raf);
    
    console.log('✅ Lenis initialized');
}

// ===================================
// Configuração do GSAP e ScrollTrigger
// ===================================
function initGSAP() {
    console.log('✨ Initializing GSAP animations...');
    
    // Registrar plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Sincronizar Lenis com ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    
    gsap.ticker.lagSmoothing(0);
    
    // Animação do Hero Title
    gsap.to('.hero-title', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3
    });
    
    // Animação do Hero Subtitle
    gsap.to('.hero-subtitle', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.6
    });
    
    // Animação do Scroll Indicator
    gsap.to('.scroll-indicator', {
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        delay: 1
    });
    
    // Animação da Featured Section
    gsap.from('.featured-section', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.featured-section',
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1
        }
    });
    
    // Animações dos itens da galeria com stagger
    gsap.utils.toArray('.gallery-item').forEach((item, index) => {
        // Fade in ao entrar na viewport
        gsap.from(item, {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                end: 'top 65%',
                toggleActions: 'play none none none'
            }
        });
        
        // Parallax sutil
        const speed = 0.5 + (index % 3) * 0.2; // Velocidades variadas
        gsap.to(item, {
            y: -30 * speed,
            ease: 'none',
            scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    });
    
    console.log('✅ GSAP animations initialized');
}

// ===================================
// Configuração do Swiper
// ===================================
function initSwiper() {
    console.log('🎠 Initializing Swiper carousel...');
    
    const swiper = new Swiper('.hero-swiper', {
        effect: 'fade',
        speed: 1000,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        keyboard: {
            enabled: true,
            onlyInViewport: true
        },
        grabCursor: true,
        on: {
            init: function() {
                console.log('✅ Swiper initialized');
            },
            slideChange: function() {
                // Adicionar animação suave ao trocar de slide
                gsap.from('.swiper-slide-active img', {
                    scale: 1.1,
                    duration: 1,
                    ease: 'power2.out'
                });
            }
        }
    });
    
    return swiper;
}

// ===================================
// Loading Screen
// ===================================
function hideLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        
        // Remover do DOM após a transição
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
        
        console.log('✅ Loading screen hidden');
    }, 1000);
}

// ===================================
// Otimizações de Performance
// ===================================
function initPerformanceOptimizations() {
    // Debounce para resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 250);
    });
    
    // Pausar animações quando a aba não está visível
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            gsap.globalTimeline.pause();
        } else {
            gsap.globalTimeline.resume();
        }
    });
    
    console.log('✅ Performance optimizations applied');
}

// ===================================
// Smooth Scroll para Links Âncora
// ===================================
function initSmoothScrollLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target && lenis) {
                lenis.scrollTo(target, {
                    offset: 0,
                    duration: 1.5,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
                });
            }
        });
    });
}

// ===================================
// Inicialização Principal
// ===================================
function init() {
    console.log('🎨 Starting initialization sequence...');
    
    // Inicializar Lenis
    initLenis();
    
    // Inicializar GSAP (após um pequeno delay para garantir que o Lenis está pronto)
    setTimeout(() => {
        initGSAP();
    }, 100);
    
    // Inicializar Swiper
    setTimeout(() => {
        initSwiper();
    }, 200);
    
    // Inicializar otimizações
    initPerformanceOptimizations();
    
    // Inicializar smooth scroll para links
    initSmoothScrollLinks();
    
    // Esconder loading screen
    hideLoadingScreen();
    
    console.log('✅ All systems initialized successfully!');
    console.log('📸 Gallery ready with', window.getPhotos ? window.getPhotos().length : 0, 'photos');
}

// ===================================
// Auto-inicializar quando tudo estiver pronto
// ===================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===================================
// Exportar para debug (opcional)
// ===================================
window.galleryDebug = {
    lenis: () => lenis,
    refreshScrollTrigger: () => ScrollTrigger.refresh(),
    version: '1.0.0'
};

console.log('💍 Pre-Wedding Gallery v1.0.0 loaded');

// Made with Bob
