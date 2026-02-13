/**
 * Gallery Module
 * Gerencia a galeria de fotos, lazy loading e geração dinâmica do grid
 */

// Lista completa de todas as fotos
const photos = [
    'DSC_4056.JPG', 'DSC_4061.JPG', 'DSC_4076.JPG', 'DSC_4079.JPG',
    'DSC_4082.JPG', 'DSC_4086.JPG', 'DSC_4092.JPG', 'DSC_4094.JPG',
    'DSC_4101.JPG', 'DSC_4104.JPG', 'DSC_4104(1).JPG', 'DSC_4105.JPG',
    'DSC_4109.JPG', 'DSC_4113.JPG', 'DSC_4116.JPG', 'DSC_4117.JPG',
    'DSC_4125.JPG', 'DSC_4127.JPG', 'DSC_4128.JPG', 'DSC_4130.JPG',
    'DSC_4132.JPG', 'DSC_4156.JPG', 'DSC_4157.JPG', 'DSC_4164.JPG',
    'DSC_4172.JPG', 'DSC_4179.JPG', 'DSC_4180.JPG', 'DSC_4183.JPG',
    'DSC_4190.JPG', 'DSC_4191.JPG', 'DSC_4199.JPG', 'DSC_4203.JPG',
    'DSC_4205.JPG', 'DSC_4209.JPG', 'DSC_4218.JPG', 'DSC_4223.JPG',
    'DSC_4225.JPG', 'DSC_4232.JPG', 'DSC_4239.JPG', 'DSC_4243.JPG',
    'DSC_4251.JPG', 'DSC_4254.JPG', 'DSC_4259.JPG', 'DSC_4284.JPG',
    'DSC_4286.JPG', 'DSC_4288.JPG', 'DSC_4350.JPG', 'DSC_4351.JPG',
    'DSC_4353.JPG', 'DSC_4354.JPG', 'DSC_4355.JPG', 'DSC_4366.JPG',
    'DSC_4373.JPG', 'DSC_4377.JPG', 'DSC_4392.JPG', 'DSC_4393.JPG',
    'DSC_4394.JPG', 'DSC_4395.JPG', 'DSC_4397.JPG', 'DSC_4398.JPG',
    'DSC_4398(1).JPG', 'DSC_4403.JPG', 'DSC_4407.JPG', 'DSC_4411.JPG',
    'DSC_4413.JPG', 'DSC_4416.JPG', 'DSC_4418.JPG', 'DSC_4419.JPG',
    'DSC_4446.JPG', 'DSC_4493.JPG', 'DSC_4494.JPG'
];

/**
 * Gera o HTML do grid de fotos
 */
function generateGalleryGrid() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    if (!galleryGrid) {
        console.error('Gallery grid element not found');
        return;
    }
    
    photos.forEach((photo, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item loaded'; // Adicionar 'loaded' imediatamente
        galleryItem.dataset.index = index;
        
        const img = document.createElement('img');
        // Carregar imagem diretamente sem lazy loading
        img.src = `assets/my-pre-wedding/${photo}`;
        img.alt = `Pre-wedding photo ${index + 1}`;
        img.className = 'lazy-image loaded';
        
        galleryItem.appendChild(img);
        galleryGrid.appendChild(galleryItem);
    });
    
    console.log(`✅ Gallery grid generated with ${photos.length} photos`);
}

/**
 * Implementa lazy loading com Intersection Observer
 */
function initLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.dataset.src;
                
                if (src) {
                    // Criar nova imagem para pré-carregar
                    const tempImg = new Image();
                    tempImg.onload = () => {
                        img.src = src;
                        img.classList.add('loaded');
                        
                        // Animar o item da galeria
                        const galleryItem = img.closest('.gallery-item');
                        if (galleryItem) {
                            galleryItem.classList.add('loaded');
                        }
                    };
                    tempImg.onerror = () => {
                        console.error(`Failed to load image: ${src}`);
                        img.alt = 'Erro ao carregar imagem';
                    };
                    tempImg.src = src;
                    
                    observer.unobserve(img);
                }
            }
        });
    }, {
        root: null,
        rootMargin: '50px',
        threshold: 0.01
    });
    
    // Observar todas as imagens lazy
    const lazyImages = document.querySelectorAll('.lazy-image');
    lazyImages.forEach(img => imageObserver.observe(img));
    
    console.log(`✅ Lazy loading initialized for ${lazyImages.length} images`);
}

/**
 * Adiciona event listeners para abrir o lightbox
 */
function initGalleryClickHandlers() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            if (window.openLightbox) {
                window.openLightbox(index);
            }
        });
        
        // Adicionar cursor pointer
        item.style.cursor = 'pointer';
    });
    
    console.log(`✅ Click handlers added to ${galleryItems.length} gallery items`);
}

/**
 * Retorna a lista de fotos (usado pelo lightbox)
 */
function getPhotos() {
    return photos;
}

/**
 * Inicializa o módulo da galeria
 */
function initGallery() {
    console.log('🎨 Initializing gallery...');
    
    // Gerar grid
    generateGalleryGrid();
    
    // Inicializar lazy loading
    initLazyLoading();
    
    // Adicionar handlers de clique (após um pequeno delay para garantir que o lightbox está pronto)
    setTimeout(() => {
        initGalleryClickHandlers();
    }, 100);
}

// Exportar funções para uso global
window.initGallery = initGallery;
window.getPhotos = getPhotos;

// Auto-inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
} else {
    initGallery();
}

// Made with Bob
