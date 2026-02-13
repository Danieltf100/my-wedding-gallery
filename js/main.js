/**
 * Main JavaScript Module
 * Integra Lenis, GSAP e Slideshow
 */

console.log('🚀 Initializing Pre-Wedding Gallery...');

// ===================================
// Configuração do Lenis (Smooth Scroll)
// ===================================
let lenis;

function initLenis() {
    // Verificar se Lenis está disponível
    if (typeof Lenis === 'undefined') {
        console.warn('⚠️ Lenis não disponível, pulando smooth scroll');
        return false;
    }
    
    console.log('🌊 Initializing Lenis smooth scroll...');
    
    try {
        lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            smoothTouch: false,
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
        return true;
    } catch (error) {
        console.error('❌ Erro ao inicializar Lenis:', error);
        return false;
    }
}

// ===================================
// Configuração do GSAP e ScrollTrigger
// ===================================
function initGSAP() {
    // Verificar se GSAP está disponível
    if (typeof gsap === 'undefined') {
        console.warn('⚠️ GSAP não disponível, usando animações CSS');
        // Fallback: mostrar elementos imediatamente
        document.querySelectorAll('.hero-title, .hero-subtitle, .scroll-indicator, .hero-cta').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
        return false;
    }
    
    console.log('✨ Initializing GSAP animations...');
    
    try {
        // Registrar plugin
        gsap.registerPlugin(ScrollTrigger);
        
        // Sincronizar Lenis com ScrollTrigger (se disponível)
        if (lenis) {
            lenis.on('scroll', ScrollTrigger.update);
            
            gsap.ticker.add((time) => {
                lenis.raf(time * 1000);
            });
            
            gsap.ticker.lagSmoothing(0);
        }
        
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
        
        // Animação do botão CTA
        gsap.to('.hero-cta', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.9
        });
        
        console.log('✅ GSAP animations initialized');
        return true;
    } catch (error) {
        console.error('❌ Erro ao inicializar GSAP:', error);
        return false;
    }
}

// ===================================
// SLIDESHOW INITIALIZATION
// ===================================
let slideshowInstance = null;

function initSlideshow() {
    // Verificar se FullscreenSlideshow está disponível
    if (typeof FullscreenSlideshow === 'undefined') {
        console.error('❌ FullscreenSlideshow class não disponível');
        console.error('Verifique se js/slideshow.js foi carregado corretamente');
        return false;
    }
    
    console.log('🎬 Initializing Fullscreen Slideshow...');
    
    try {
        const photos = window.getPhotos();
        
        if (!photos || photos.length === 0) {
            console.error('❌ Nenhuma foto encontrada');
            return false;
        }
        
        console.log(`📸 Carregando ${photos.length} fotos`);
        
        slideshowInstance = new FullscreenSlideshow({
            photos: photos,
            autoplay: true,
            autoplayDelay: 5000,
            transition: 'fade',
            preloadCount: 3,
            loop: true,
            keyboard: true,
            touch: true
        });
        
        // Conectar botão "Ver Galeria" do hero
        const heroCta = document.querySelector('.hero-cta');
        if (heroCta) {
            // Remover listeners anteriores
            const newBtn = heroCta.cloneNode(true);
            heroCta.parentNode.replaceChild(newBtn, heroCta);
            
            newBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('🖱️ Botão "Ver Galeria" clicado');
                
                if (slideshowInstance && typeof slideshowInstance.open === 'function') {
                    slideshowInstance.open(0);
                    console.log('✅ Slideshow aberto');
                } else {
                    console.error('❌ Slideshow não está disponível');
                }
            });
            console.log('✅ Hero CTA connected to slideshow');
        } else {
            console.warn('⚠️ Botão "Ver Galeria" não encontrado');
        }
        
        // Expor globalmente para debug
        window.slideshow = slideshowInstance;
        
        console.log('✅ Slideshow initialized');
        return true;
    } catch (error) {
        console.error('❌ Erro ao inicializar slideshow:', error);
        console.error('Stack trace:', error.stack);
        return false;
    }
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
            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        }, 250);
    });
    
    // Pausar animações quando a aba não está visível
    document.addEventListener('visibilitychange', () => {
        if (typeof gsap !== 'undefined' && gsap.globalTimeline) {
            if (document.hidden) {
                gsap.globalTimeline.pause();
            } else {
                gsap.globalTimeline.resume();
            }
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
// HORIZONTAL GALLERY INITIALIZATION
// ===================================
let horizontalGalleryInstance = null;

function initHorizontalGallery() {
    // Verificar se HorizontalGallery está disponível
    if (typeof HorizontalGallery === 'undefined') {
        console.warn('⚠️ HorizontalGallery class não disponível');
        return false;
    }
    
    console.log('🎨 Initializing Horizontal Gallery...');
    
    try {
        const photos = window.getPhotos();
        
        if (!photos || photos.length === 0) {
            console.error('❌ Nenhuma foto encontrada para galeria horizontal');
            return false;
        }
        
        horizontalGalleryInstance = new HorizontalGallery({
            photos: photos,
            onItemClick: (index) => {
                // Quando clicar em um item da galeria horizontal, abrir slideshow
                console.log('🖼️ Opening slideshow from horizontal gallery at index', index);
                if (slideshowInstance && typeof slideshowInstance.open === 'function') {
                    slideshowInstance.open(index);
                }
            }
        });
        
        // Expor globalmente para debug
        window.horizontalGallery = horizontalGalleryInstance;
        
        console.log('✅ Horizontal Gallery initialized');
        return true;
    } catch (error) {
        console.error('❌ Erro ao inicializar horizontal gallery:', error);
        return false;
    }
}

// ===================================
// PARALLAX STORYTELLING INITIALIZATION
// ===================================
let parallaxStorytellingInstance = null;

function initParallaxStorytelling() {
    // Verificar se ParallaxStorytelling está disponível
    if (typeof ParallaxStorytelling === 'undefined') {
        console.warn('⚠️ ParallaxStorytelling class não disponível');
        return false;
    }
    
    console.log('💕 Initializing Parallax Storytelling...');
    
    try {
        const photos = window.getPhotos();
        
        if (!photos || photos.length <= 10) {
            console.warn('⚠️ Não há fotos suficientes para parallax storytelling');
            return false;
        }
        
        parallaxStorytellingInstance = new ParallaxStorytelling({
            photos: photos,
            onPhotoClick: (index) => {
                // Quando clicar em uma foto do parallax, abrir slideshow
                console.log('💕 Opening slideshow from parallax at index', index);
                if (slideshowInstance && typeof slideshowInstance.open === 'function') {
                    slideshowInstance.open(index);
                }
            }
        });
        
        // Expor globalmente para debug
        window.parallaxStorytelling = parallaxStorytellingInstance;
        
        console.log('✅ Parallax Storytelling initialized');
        return true;
    } catch (error) {
        console.error('❌ Erro ao inicializar parallax storytelling:', error);
        return false;
    }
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
    
    // Inicializar Slideshow (após GSAP)
    setTimeout(() => {
        initSlideshow();
    }, 300);
    
    // Inicializar Horizontal Gallery (após Slideshow)
    setTimeout(() => {
        initHorizontalGallery();
    }, 500);
    
    // Inicializar Parallax Storytelling (após Horizontal Gallery)
    setTimeout(() => {
        initParallaxStorytelling();
    }, 700);
    
    // Inicializar otimizações
    initPerformanceOptimizations();
    
    // Inicializar smooth scroll para links
    initSmoothScrollLinks();
    
    // Esconder loading screen
    hideLoadingScreen();
    
    console.log('✅ All systems initialized successfully!');
    console.log('📸 Gallery data ready with', window.getPhotos ? window.getPhotos().length : 0, 'photos');
}

// ===================================
// Auto-inicializar quando tudo estiver pronto
// ===================================
// Tratamento de erros globais
window.addEventListener('error', (event) => {
    console.error('❌ Erro global capturado:', event.error);
    console.error('Arquivo:', event.filename);
    console.error('Linha:', event.lineno);
});

// Tratamento de erros de carregamento de recursos
window.addEventListener('error', (event) => {
    if (event.target.tagName === 'SCRIPT') {
        console.error('❌ Erro ao carregar script:', event.target.src);
    }
}, true);

// Auto-inicializar quando tudo estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    // DOM já está pronto, inicializar imediatamente
    init();
}

// ===================================
// Exportar para debug (opcional)
// ===================================
window.galleryDebug = {
    lenis: () => lenis,
    slideshow: () => slideshowInstance,
    horizontalGallery: () => horizontalGalleryInstance,
    parallaxStorytelling: () => parallaxStorytellingInstance,
    refreshScrollTrigger: () => {
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.refresh();
        } else {
            console.warn('ScrollTrigger não disponível');
        }
    },
    testSlideshow: () => {
        if (slideshowInstance) {
            slideshowInstance.open(0);
        } else {
            console.error('Slideshow não inicializado');
        }
    },
    testHorizontalGallery: () => {
        if (horizontalGalleryInstance) {
            console.log('Horizontal Gallery:', horizontalGalleryInstance);
            console.log('Items:', horizontalGalleryInstance.elements.items.length);
        } else {
            console.error('Horizontal Gallery não inicializada');
        }
    },
    testParallaxStorytelling: () => {
        if (parallaxStorytellingInstance) {
            console.log('Parallax Storytelling:', parallaxStorytellingInstance);
            console.log('Items:', parallaxStorytellingInstance.elements.items.length);
        } else {
            console.error('Parallax Storytelling não inicializado');
        }
    },
    version: '3.0.0'
};

console.log('💍 Pre-Wedding Gallery v1.0.0 loaded');

// Made with Bob
