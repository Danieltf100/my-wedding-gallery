/**
 * Horizontal Gallery - Apple Style
 * Scroll vertical que move fotos horizontalmente
 * Integrado com slideshow fullscreen
 * 
 * @author Bob
 * @version 1.0.0
 */

class HorizontalGallery {
  constructor(options = {}) {
    this.config = {
      photos: options.photos || [],
      maxPhotos: 10, // Apenas primeiras 10 fotos
      sectionSelector: '.horizontal-gallery-section',
      trackSelector: '.horizontal-gallery-track',
      progressBarSelector: '.gallery-progress-bar',
      itemClass: 'horizontal-gallery-item',
      onItemClick: options.onItemClick || null
    };
    
    this.elements = {
      section: null,
      track: null,
      progressBar: null,
      items: []
    };
    
    this.state = {
      scrollProgress: 0,
      maxScroll: 0,
      trackWidth: 0
    };
    
    this.init();
  }
  
  /**
   * Inicializa a galeria horizontal
   */
  init() {
    console.log('🎨 Initializing Horizontal Gallery...');
    
    // Cachear elementos
    this.cacheElements();
    
    // Criar items da galeria
    this.createGalleryItems();
    
    // Calcular dimensões
    this.calculateDimensions();
    
    // Anexar event listeners
    this.attachEventListeners();
    
    console.log('✅ Horizontal Gallery initialized with', this.config.photos.length, 'photos');
  }
  
  /**
   * Cacheia referências dos elementos DOM
   */
  cacheElements() {
    this.elements.section = document.querySelector(this.config.sectionSelector);
    this.elements.track = document.querySelector(this.config.trackSelector);
    this.elements.progressBar = document.querySelector(this.config.progressBarSelector);
    
    if (!this.elements.section || !this.elements.track) {
      console.error('❌ Horizontal gallery elements not found');
      return;
    }
  }
  
  /**
   * Cria os items da galeria dinamicamente
   */
  createGalleryItems() {
    if (!this.elements.track) return;
    
    // Limpar track
    this.elements.track.innerHTML = '';
    
    // Usar apenas as primeiras 10 fotos
    const photosToShow = this.config.photos.slice(0, this.config.maxPhotos);
    
    // Criar item para cada foto
    photosToShow.forEach((photo, index) => {
      const item = this.createGalleryItem(photo, index);
      this.elements.track.appendChild(item);
      this.elements.items.push(item);
    });
    
    console.log(`✅ Created ${this.elements.items.length} horizontal gallery items (first ${this.config.maxPhotos})`);
  }
  
  /**
   * Cria um item individual da galeria
   * @param {string} photo - Nome do arquivo da foto
   * @param {number} index - Índice da foto
   * @returns {HTMLElement} Item da galeria
   */
  createGalleryItem(photo, index) {
    const item = document.createElement('div');
    item.className = this.config.itemClass;
    item.setAttribute('data-index', index);
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `Ver foto ${index + 1} em tela cheia`);
    
    // Criar imagem
    const img = document.createElement('img');
    const photoPath = typeof photo === 'string' 
      ? `assets/my-pre-wedding/${photo}` 
      : photo.src;
    
    img.src = photoPath;
    img.alt = typeof photo === 'string' 
      ? `Foto ${index + 1}` 
      : (photo.alt || `Foto ${index + 1}`);
    img.loading = 'lazy';
    
    // Montar item (sem overlay)
    item.appendChild(img);
    
    // Event listener para abrir slideshow
    item.addEventListener('click', () => this.handleItemClick(index));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.handleItemClick(index);
      }
    });
    
    return item;
  }
  
  /**
   * Calcula dimensões para o scroll horizontal
   */
  calculateDimensions() {
    if (!this.elements.track) return;
    
    // Calcular largura total do track
    const trackRect = this.elements.track.getBoundingClientRect();
    const itemsWidth = Array.from(this.elements.items).reduce((total, item) => {
      return total + item.offsetWidth;
    }, 0);
    
    // Adicionar gaps entre items
    const gap = parseFloat(getComputedStyle(this.elements.track).gap) || 0;
    const totalGaps = (this.elements.items.length - 1) * gap;
    
    this.state.trackWidth = itemsWidth + totalGaps;
    this.state.maxScroll = this.state.trackWidth - window.innerWidth;
    
    // Ajustar altura da seção para permitir scroll suficiente
    // Altura = viewport + espaço para scroll horizontal completo
    const scrollHeight = window.innerHeight + this.state.maxScroll;
    this.elements.section.style.height = `${scrollHeight}px`;
    
    console.log('📏 Dimensions calculated:', {
      trackWidth: this.state.trackWidth,
      maxScroll: this.state.maxScroll,
      sectionHeight: scrollHeight,
      itemsCount: this.elements.items.length
    });
  }
  
  /**
   * Anexa event listeners
   */
  attachEventListeners() {
    // Scroll listener com throttle
    let ticking = false;
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          this.handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    });
    
    // Resize listener com debounce
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        this.calculateDimensions();
        this.handleScroll();
      }, 250);
    });
  }
  
  /**
   * Manipula o evento de scroll
   */
  handleScroll() {
    if (!this.elements.section || !this.elements.track) return;
    
    // Obter posição da seção
    const sectionRect = this.elements.section.getBoundingClientRect();
    const sectionTop = sectionRect.top;
    const sectionHeight = sectionRect.height;
    const viewportHeight = window.innerHeight;
    
    // Calcular progresso do scroll
    // Se a seção ainda não chegou no topo, progresso = 0
    if (sectionTop > 0) {
      this.state.scrollProgress = 0;
    }
    // Se a seção já passou completamente, progresso = 1
    else if (sectionTop < -(sectionHeight - viewportHeight)) {
      this.state.scrollProgress = 1;
    }
    // Seção está passando pela viewport
    else {
      // Calcular progresso baseado em quanto da seção já passou
      const scrolled = Math.abs(sectionTop);
      const scrollRange = sectionHeight - viewportHeight;
      this.state.scrollProgress = scrolled / scrollRange;
    }
    
    // Aplicar transformação horizontal
    const translateX = -this.state.scrollProgress * this.state.maxScroll;
    this.elements.track.style.transform = `translateX(${translateX}px)`;
    
    // Atualizar barra de progresso
    if (this.elements.progressBar) {
      this.elements.progressBar.style.width = `${this.state.scrollProgress * 100}%`;
    }
    
    // Aplicar efeitos parallax nos items
    this.applyParallaxEffect();
  }
  
  /**
   * Aplica efeito parallax nos items
   */
  applyParallaxEffect() {
    this.elements.items.forEach((item, index) => {
      const itemRect = item.getBoundingClientRect();
      const itemCenter = itemRect.left + itemRect.width / 2;
      const viewportCenter = window.innerWidth / 2;
      const distance = (itemCenter - viewportCenter) / window.innerWidth;
      
      // Escala baseada na distância do centro
      const scale = 1 - Math.abs(distance) * 0.1;
      const clampedScale = Math.max(0.9, Math.min(1, scale));
      
      // Aplicar transformação
      item.style.transform = `scale(${clampedScale})`;
      
      // Opacidade baseada na distância
      const opacity = 1 - Math.abs(distance) * 0.3;
      const clampedOpacity = Math.max(0.7, Math.min(1, opacity));
      item.style.opacity = clampedOpacity;
    });
  }
  
  /**
   * Manipula clique em um item
   * @param {number} index - Índice do item clicado
   */
  handleItemClick(index) {
    console.log('🖱️ Gallery item clicked:', index);
    
    // Chamar callback se fornecido
    if (typeof this.config.onItemClick === 'function') {
      this.config.onItemClick(index);
    }
  }
  
  /**
   * Destrói a galeria e limpa event listeners
   */
  destroy() {
    // Remover items
    this.elements.items.forEach(item => item.remove());
    this.elements.items = [];
    
    console.log('🗑️ Horizontal Gallery destroyed');
  }
}

// Exportar para uso global
window.HorizontalGallery = HorizontalGallery;

console.log('📦 horizontal-gallery.js loaded');

// Made with Bob
