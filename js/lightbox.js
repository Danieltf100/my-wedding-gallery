/**
 * Lightbox Module
 * Gerencia a visualização ampliada de fotos com navegação e gestures
 */

class Lightbox {
    constructor() {
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = this.lightbox.querySelector('.lightbox-image');
        this.closeBtn = this.lightbox.querySelector('.lightbox-close');
        this.prevBtn = this.lightbox.querySelector('.lightbox-prev');
        this.nextBtn = this.lightbox.querySelector('.lightbox-next');
        this.currentCounter = this.lightbox.querySelector('.lightbox-current');
        this.totalCounter = this.lightbox.querySelector('.lightbox-total');
        
        this.currentIndex = 0;
        this.photos = [];
        this.isOpen = false;
        
        // Touch gesture properties
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.minSwipeDistance = 50;
        
        this.init();
    }
    
    init() {
        console.log('🖼️ Initializing lightbox...');
        
        // Obter lista de fotos
        if (window.getPhotos) {
            this.photos = window.getPhotos();
            this.totalCounter.textContent = this.photos.length;
        }
        
        // Event listeners
        this.closeBtn.addEventListener('click', () => this.close());
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
        
        // Fechar ao clicar fora da imagem
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.close();
            }
        });
        
        // Navegação por teclado
        document.addEventListener('keydown', (e) => {
            if (!this.isOpen) return;
            
            switch(e.key) {
                case 'Escape':
                    this.close();
                    break;
                case 'ArrowLeft':
                    this.prev();
                    break;
                case 'ArrowRight':
                    this.next();
                    break;
            }
        });
        
        // Touch gestures
        this.lightbox.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        this.lightbox.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, { passive: true });
        
        console.log('✅ Lightbox initialized');
    }
    
    open(index) {
        this.currentIndex = index;
        this.isOpen = true;
        
        // Atualizar imagem
        this.updateImage();
        
        // Mostrar lightbox
        this.lightbox.classList.add('active');
        
        // Prevenir scroll do body
        document.body.style.overflow = 'hidden';
        
        console.log(`📸 Opened lightbox at index ${index}`);
    }
    
    close() {
        this.isOpen = false;
        this.lightbox.classList.remove('active');
        
        // Restaurar scroll do body
        document.body.style.overflow = '';
        
        console.log('❌ Closed lightbox');
    }
    
    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.photos.length) % this.photos.length;
        this.updateImage();
    }
    
    next() {
        this.currentIndex = (this.currentIndex + 1) % this.photos.length;
        this.updateImage();
    }
    
    updateImage() {
        const photo = this.photos[this.currentIndex];
        const imagePath = `assets/my-pre-wedding/${photo}`;
        
        // Fade out
        this.lightboxImage.style.opacity = '0';
        
        // Carregar nova imagem
        setTimeout(() => {
            this.lightboxImage.src = imagePath;
            this.lightboxImage.alt = `Pre-wedding photo ${this.currentIndex + 1}`;
            
            // Atualizar contador
            this.currentCounter.textContent = this.currentIndex + 1;
            
            // Fade in
            this.lightboxImage.onload = () => {
                this.lightboxImage.style.opacity = '1';
            };
        }, 150);
    }
    
    handleSwipe() {
        const swipeDistance = this.touchEndX - this.touchStartX;
        
        if (Math.abs(swipeDistance) > this.minSwipeDistance) {
            if (swipeDistance > 0) {
                // Swipe right - previous
                this.prev();
            } else {
                // Swipe left - next
                this.next();
            }
        }
    }
}

// Inicializar lightbox
let lightboxInstance;

function initLightbox() {
    lightboxInstance = new Lightbox();
}

// Função global para abrir o lightbox
function openLightbox(index) {
    if (lightboxInstance) {
        lightboxInstance.open(index);
    }
}

// Exportar para uso global
window.initLightbox = initLightbox;
window.openLightbox = openLightbox;

// Auto-inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLightbox);
} else {
    initLightbox();
}

// Made with Bob
