/**
 * FullscreenSlideshow - Slideshow fullscreen mobile-first
 * Implementa navegação, gestos swipe, preloading inteligente e acessibilidade
 * 
 * DEBUG:
 * - Abra o console do navegador (F12)
 * - Execute: window.slideshow
 * - Verifique se não há erros
 * - Teste: window.slideshow.open(0)
 * 
 * TESTES:
 * - Mobile: Teste swipe gestures
 * - Desktop: Teste navegação por teclado
 * - Verifique loading spinner
 * - Confirme preloading (Network tab)
 * 
 * @class FullscreenSlideshow
 * @author Bob
 * @version 1.0.0
 */
/**
 * FullscreenSlideshow - Slideshow fullscreen mobile-first
 * Implementa navegação, gestos swipe, preloading inteligente e acessibilidade
 * 
 * @class FullscreenSlideshow
 * @author Bob
 * @version 1.0.0
 */
class FullscreenSlideshow {
  /**
   * Construtor da classe FullscreenSlideshow
   * @param {Object} options - Opções de configuração
   */
  constructor(options = {}) {
    // Configurações
    this.config = {
      photos: options.photos || [],
      startIndex: options.startIndex || 0,
      autoplay: options.autoplay !== false,
      autoplayDelay: options.autoplayDelay || 5000,
      transition: options.transition || 'fade',
      preloadCount: options.preloadCount || 3,
      loop: options.loop !== false,
      keyboard: options.keyboard !== false,
      touch: options.touch !== false
    };
    
    // Estados
    this.state = {
      currentIndex: this.config.startIndex,
      isOpen: false,
      isPlaying: this.config.autoplay,
      isTransitioning: false,
      loadedSlides: new Set(),
      preloadedSlides: new Set()
    };
    
    // Elementos DOM
    this.elements = {
      container: null,
      track: null,
      slides: [],
      btnPrev: null,
      btnNext: null,
      btnPlay: null,
      btnClose: null,
      counter: null,
      loading: null
    };
    
    // Timers
    this.timers = {
      autoplay: null,
      preload: null
    };
    
    // Touch/Swipe
    this.touch = {
      startX: 0,
      endX: 0,
      startY: 0,
      endY: 0,
      isDragging: false,
      minSwipeDistance: 50
    };
    
    // Focus trap
    this.focusTrap = {
      previousFocus: null,
      focusableElements: []
    };
    
    this.init();
  }
  
  // ============================================
  // INITIALIZATION
  // ============================================
  
  /**
   * Inicializa o slideshow
   */
  init() {
    console.log('🚀 Iniciando FullscreenSlideshow...');
    console.log('📸 Fotos:', this.config.photos.length);
    
    console.log('🏗️ Criando DOM...');
    this.createDOM();
    
    console.log('💾 Cacheando elementos...');
    this.cacheElements();
    
    console.log('🔗 Anexando event listeners...');
    this.attachEventListeners();
    
    console.log('✅ FullscreenSlideshow initialized with', this.config.photos.length, 'photos');
    console.log('📦 Elements cached:', {
      container: !!this.elements.container,
      track: !!this.elements.track,
      slides: this.elements.slides.length,
      btnPrev: !!this.elements.btnPrev,
      btnNext: !!this.elements.btnNext,
      btnPlay: !!this.elements.btnPlay,
      btnClose: !!this.elements.btnClose
    });
  }
  
  /**
   * Cria a estrutura DOM do slideshow
   */
  createDOM() {
    // Criar container principal
    const container = document.createElement('div');
    container.className = 'slideshow-container';
    container.setAttribute('role', 'dialog');
    container.setAttribute('aria-modal', 'true');
    container.setAttribute('aria-label', 'Galeria de fotos em tela cheia');
    
    // Criar track de slides
    const track = document.createElement('div');
    track.className = 'slideshow-track';
    
    // Criar slides
    this.config.photos.forEach((photo, index) => {
      const slide = document.createElement('div');
      slide.className = 'slideshow-slide';
      slide.setAttribute('data-index', index);
      slide.setAttribute('role', 'img');
      
      // Construir aria-label apropriado
      const ariaLabel = typeof photo === 'string'
        ? `Foto ${index + 1} de ${this.config.photos.length}`
        : (photo.alt || `Foto ${index + 1} de ${this.config.photos.length}`);
      
      slide.setAttribute('aria-label', ariaLabel);
      
      // Placeholder para a imagem (será carregada sob demanda)
      const imgWrapper = document.createElement('div');
      imgWrapper.className = 'slideshow-slide-img-wrapper';
      
      slide.appendChild(imgWrapper);
      track.appendChild(slide);
    });
    
    // Criar controles
    const controls = this.createControls();
    
    // Criar loading spinner
    const loading = document.createElement('div');
    loading.className = 'slideshow-loading';
    loading.innerHTML = '<div class="spinner"></div>';
    loading.setAttribute('aria-live', 'polite');
    loading.setAttribute('aria-label', 'Carregando imagem');
    
    // Montar estrutura
    container.appendChild(track);
    container.appendChild(controls);
    container.appendChild(loading);
    
    // Adicionar ao body
    document.body.appendChild(container);
  }
  
  /**
   * Cria os controles do slideshow
   * @returns {HTMLElement} Elemento com os controles
   */
  createControls() {
    const controls = document.createElement('div');
    controls.className = 'slideshow-controls';
    
    // Botão anterior
    const btnPrev = document.createElement('button');
    btnPrev.className = 'slideshow-btn slideshow-btn--prev';
    btnPrev.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>';
    btnPrev.setAttribute('aria-label', 'Foto anterior');
    btnPrev.setAttribute('type', 'button');
    
    // Botão próximo
    const btnNext = document.createElement('button');
    btnNext.className = 'slideshow-btn slideshow-btn--next';
    btnNext.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>';
    btnNext.setAttribute('aria-label', 'Próxima foto');
    btnNext.setAttribute('type', 'button');
    
    // Botão play/pause
    const btnPlay = document.createElement('button');
    btnPlay.className = 'slideshow-btn slideshow-btn--play';
    btnPlay.innerHTML = '<svg class="icon-pause" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg><svg class="icon-play" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>';
    btnPlay.setAttribute('aria-label', 'Pausar apresentação automática');
    btnPlay.setAttribute('type', 'button');
    
    // Botão fechar
    const btnClose = document.createElement('button');
    btnClose.className = 'slideshow-btn slideshow-btn--close';
    btnClose.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
    btnClose.setAttribute('aria-label', 'Fechar galeria');
    btnClose.setAttribute('type', 'button');
    
    // Contador
    const counter = document.createElement('div');
    counter.className = 'slideshow-counter';
    counter.setAttribute('aria-live', 'polite');
    counter.setAttribute('aria-atomic', 'true');
    counter.textContent = '1 / ' + this.config.photos.length;
    
    // Montar controles
    controls.appendChild(btnPrev);
    controls.appendChild(btnNext);
    controls.appendChild(btnPlay);
    controls.appendChild(btnClose);
    controls.appendChild(counter);
    
    return controls;
  }
  
  /**
   * Cacheia referências dos elementos DOM
   */
  cacheElements() {
    console.log('🔍 Procurando elementos no DOM...');
    
    this.elements.container = document.querySelector('.slideshow-container');
    console.log('Container:', this.elements.container ? '✅ Encontrado' : '❌ Não encontrado');
    
    this.elements.track = document.querySelector('.slideshow-track');
    console.log('Track:', this.elements.track ? '✅ Encontrado' : '❌ Não encontrado');
    
    this.elements.slides = Array.from(document.querySelectorAll('.slideshow-slide'));
    console.log('Slides:', this.elements.slides.length, 'encontrados');
    
    this.elements.btnPrev = document.querySelector('.slideshow-btn--prev');
    this.elements.btnNext = document.querySelector('.slideshow-btn--next');
    this.elements.btnPlay = document.querySelector('.slideshow-btn--play');
    this.elements.btnClose = document.querySelector('.slideshow-btn--close');
    this.elements.counter = document.querySelector('.slideshow-counter');
    this.elements.loading = document.querySelector('.slideshow-loading');
    
    console.log('Botões:', {
      prev: !!this.elements.btnPrev,
      next: !!this.elements.btnNext,
      play: !!this.elements.btnPlay,
      close: !!this.elements.btnClose
    });
    
    if (!this.elements.container) {
      console.error('❌ ERRO CRÍTICO: Container não foi encontrado no DOM!');
      console.error('Verificando se foi adicionado ao body...');
      const containers = document.querySelectorAll('.slideshow-container');
      console.error('Containers encontrados:', containers.length);
    }
  }
  
  /**
   * Anexa todos os event listeners
   */
  attachEventListeners() {
    // Navegação
    this.elements.btnPrev.addEventListener('click', () => this.prev());
    this.elements.btnNext.addEventListener('click', () => this.next());
    this.elements.btnPlay.addEventListener('click', () => this.toggleAutoplay());
    this.elements.btnClose.addEventListener('click', () => this.close());
    
    // Touch/Swipe (mobile-first)
    if (this.config.touch) {
      this.elements.track.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: false });
      this.elements.track.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
      this.elements.track.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true });
      
      // Suporte a mouse drag (desktop)
      this.elements.track.addEventListener('mousedown', (e) => this.handleTouchStart(e), { passive: false });
      this.elements.track.addEventListener('mousemove', (e) => this.handleTouchMove(e), { passive: false });
      this.elements.track.addEventListener('mouseup', (e) => this.handleTouchEnd(e), { passive: true });
      this.elements.track.addEventListener('mouseleave', (e) => this.handleTouchEnd(e), { passive: true });
    }
    
    // Keyboard (acessibilidade)
    if (this.config.keyboard) {
      document.addEventListener('keydown', (e) => this.handleKeydown(e));
    }
  }
  
  // ============================================
  // NAVIGATION
  // ============================================
  
  /**
   * Navega para a foto anterior
   */
  prev() {
    if (this.state.isTransitioning) return;
    
    const prevIndex = this.getValidIndex(this.state.currentIndex - 1);
    this.goTo(prevIndex);
    this.resetAutoplay();
  }
  
  /**
   * Navega para a próxima foto
   */
  next() {
    if (this.state.isTransitioning) return;
    
    const nextIndex = this.getValidIndex(this.state.currentIndex + 1);
    this.goTo(nextIndex);
    this.resetAutoplay();
  }
  
  /**
   * Navega para um índice específico
   * @param {number} index - Índice do slide
   */
  goTo(index) {
    if (this.state.isTransitioning) return;
    if (!this.isValidIndex(index)) return;
    
    const validIndex = this.getValidIndex(index);
    
    try {
      this.state.isTransitioning = true;
      
      // Remover classe active do slide atual
      const currentSlide = this.elements.slides[this.state.currentIndex];
      if (currentSlide) {
        currentSlide.classList.remove('active');
      }
      
      // Atualizar índice
      this.state.currentIndex = validIndex;
      
      // Adicionar classe active ao novo slide
      const newSlide = this.elements.slides[validIndex];
      if (newSlide) {
        newSlide.classList.add('active');
      }
      
      // Carregar slide atual
      this.loadSlide(validIndex);
      
      // Atualizar UI
      this.updateIndicators();
      
      // Preload próximos slides
      this.preloadNextSlides();
      
      // Liberar transição após 600ms (duração da animação CSS)
      setTimeout(() => {
        this.state.isTransitioning = false;
      }, 600);
      
    } catch (error) {
      console.error('❌ Error navigating to slide:', error);
      this.state.isTransitioning = false;
    }
  }
  
  // ============================================
  // OPEN/CLOSE
  // ============================================
  
  /**
   * Abre o slideshow
   * @param {number} startIndex - Índice inicial
   */
  open(startIndex = 0) {
    console.log('🎬 Tentando abrir slideshow...', {
      isOpen: this.state.isOpen,
      startIndex: startIndex,
      hasContainer: !!this.elements.container,
      containerInDOM: document.contains(this.elements.container)
    });
    
    if (this.state.isOpen) {
      console.warn('⚠️ Slideshow já está aberto');
      return;
    }
    
    // Verificar se container existe
    if (!this.elements.container) {
      console.error('❌ Container não encontrado! Tentando recriar...');
      this.cacheElements();
      
      if (!this.elements.container) {
        console.error('❌ Falha ao encontrar container mesmo após cache');
        return;
      }
    }
    
    try {
      console.log('📝 Salvando focus atual...');
      // Salvar focus atual
      this.focusTrap.previousFocus = document.activeElement;
      
      console.log('🚫 Prevenindo scroll do body...');
      // Prevenir scroll do body
      document.body.style.overflow = 'hidden';
      
      console.log('✨ Adicionando classe active ao container...');
      // Adicionar classe active
      this.elements.container.classList.add('active');
      this.state.isOpen = true;
      
      console.log('🎯 Indo para slide', startIndex);
      // Ir para o slide inicial
      this.goTo(startIndex);
      
      console.log('▶️ Verificando autoplay...');
      // Iniciar autoplay se configurado
      if (this.config.autoplay && this.state.isPlaying) {
        console.log('▶️ Iniciando autoplay...');
        this.startAutoplay();
      }
      
      console.log('🎮 Atualizando botão play...');
      // Atualizar botão play
      this.updatePlayButton();
      
      console.log('🎯 Definindo focus...');
      // Focus no container para trap
      requestAnimationFrame(() => {
        if (this.elements.btnClose) {
          this.elements.btnClose.focus();
          console.log('✅ Focus definido no botão close');
        }
      });
      
      console.log('✅ Slideshow opened at index', startIndex);
      
    } catch (error) {
      console.error('❌ Error opening slideshow:', error);
      console.error('Stack trace:', error.stack);
      console.error('Elements:', this.elements);
      console.error('State:', this.state);
    }
  }
  
  /**
   * Fecha o slideshow
   */
  close() {
    if (!this.state.isOpen) return;
    
    try {
      // Parar autoplay
      this.stopAutoplay();
      
      // Remover classe active
      this.elements.container.classList.remove('active');
      this.state.isOpen = false;
      
      // Restaurar scroll do body
      document.body.style.overflow = '';
      
      // Restaurar focus
      if (this.focusTrap.previousFocus) {
        this.focusTrap.previousFocus.focus();
      }
      
      console.log('✅ Slideshow closed');
      
    } catch (error) {
      console.error('❌ Error closing slideshow:', error);
    }
  }
  
  // ============================================
  // AUTOPLAY
  // ============================================
  
  /**
   * Inicia o autoplay
   */
  startAutoplay() {
    if (!this.config.autoplay) return;
    
    this.stopAutoplay(); // Limpar timer existente
    
    this.timers.autoplay = setInterval(() => {
      this.next();
    }, this.config.autoplayDelay);
    
    this.state.isPlaying = true;
    this.updatePlayButton();
  }
  
  /**
   * Para o autoplay
   */
  stopAutoplay() {
    if (this.timers.autoplay) {
      clearInterval(this.timers.autoplay);
      this.timers.autoplay = null;
    }
    
    this.state.isPlaying = false;
    this.updatePlayButton();
  }
  
  /**
   * Alterna entre play e pause
   */
  toggleAutoplay() {
    if (this.state.isPlaying) {
      this.stopAutoplay();
    } else {
      this.startAutoplay();
    }
  }
  
  /**
   * Reinicia o autoplay após interação
   */
  resetAutoplay() {
    if (this.config.autoplay && this.state.isPlaying) {
      this.startAutoplay();
    }
  }
  
  // ============================================
  // PRELOADING
  // ============================================
  
  /**
   * Carrega um slide específico
   * @param {number} index - Índice do slide
   */
  loadSlide(index) {
    if (!this.isValidIndex(index)) return;
    if (this.state.loadedSlides.has(index)) return;
    
    const slide = this.elements.slides[index];
    if (!slide) return;
    
    const photo = this.config.photos[index];
    if (!photo) return;
    
    const imgWrapper = slide.querySelector('.slideshow-slide-img-wrapper');
    if (!imgWrapper) return;
    
    // Verificar se já existe imagem
    let img = imgWrapper.querySelector('img');
    if (img) {
      this.state.loadedSlides.add(index);
      return;
    }
    
    // Mostrar loading
    this.showLoading();
    
    // Criar nova imagem
    img = document.createElement('img');
    
    // Construir caminho da imagem
    // Se photo é string, construir caminho completo
    const imageSrc = typeof photo === 'string'
      ? `assets/my-pre-wedding/${photo}`
      : photo.src;
    
    const imageAlt = typeof photo === 'string'
      ? `Foto ${index + 1} de ${this.config.photos.length}`
      : (photo.alt || `Foto ${index + 1}`);
    
    img.alt = imageAlt;
    img.className = 'slideshow-slide-img';
    
    // Handlers de carregamento
    img.onload = () => {
      this.state.loadedSlides.add(index);
      this.hideLoading();
      
      // Fade in suave
      requestAnimationFrame(() => {
        img.style.opacity = '1';
      });
    };
    
    img.onerror = () => {
      console.error('❌ Error loading image:', imageSrc);
      this.hideLoading();
      
      // Fallback: mostrar placeholder
      imgWrapper.innerHTML = '<div class="image-error">Erro ao carregar imagem</div>';
    };
    
    // Definir src para iniciar carregamento
    img.src = imageSrc;
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
    
    // Adicionar ao DOM
    imgWrapper.appendChild(img);
  }
  
  /**
   * Pré-carrega os próximos slides
   */
  preloadNextSlides() {
    // Limpar timer existente
    if (this.timers.preload) {
      clearTimeout(this.timers.preload);
    }
    
    // Preload com staggered loading (200ms entre cada)
    for (let i = 1; i <= this.config.preloadCount; i++) {
      const nextIndex = this.getValidIndex(this.state.currentIndex + i);
      
      if (!this.state.preloadedSlides.has(nextIndex)) {
        this.timers.preload = setTimeout(() => {
          this.loadSlide(nextIndex);
          this.state.preloadedSlides.add(nextIndex);
        }, i * 200);
      }
    }
  }
  
  // ============================================
  // TOUCH/SWIPE
  // ============================================
  
  /**
   * Handler para início do touch/drag
   * @param {TouchEvent|MouseEvent} e - Evento
   */
  handleTouchStart(e) {
    if (!this.state.isOpen) return;
    
    const touch = e.touches ? e.touches[0] : e;
    
    this.touch.startX = touch.clientX;
    this.touch.startY = touch.clientY;
    this.touch.isDragging = true;
    
    // Pausar autoplay durante interação
    if (this.state.isPlaying) {
      this.stopAutoplay();
    }
  }
  
  /**
   * Handler para movimento do touch/drag
   * @param {TouchEvent|MouseEvent} e - Evento
   */
  handleTouchMove(e) {
    if (!this.touch.isDragging) return;
    
    const touch = e.touches ? e.touches[0] : e;
    
    this.touch.endX = touch.clientX;
    this.touch.endY = touch.clientY;
    
    // Calcular diferenças
    const diffX = Math.abs(this.touch.endX - this.touch.startX);
    const diffY = Math.abs(this.touch.endY - this.touch.startY);
    
    // Se movimento horizontal > vertical, prevenir scroll
    if (diffX > diffY) {
      e.preventDefault();
    }
  }
  
  /**
   * Handler para fim do touch/drag
   * @param {TouchEvent|MouseEvent} e - Evento
   */
  handleTouchEnd(e) {
    if (!this.touch.isDragging) return;
    
    const diffX = this.touch.endX - this.touch.startX;
    const distance = Math.abs(diffX);
    
    // Processar swipe se distância > threshold
    if (distance > this.touch.minSwipeDistance) {
      if (diffX > 0) {
        // Swipe right -> anterior
        this.prev();
      } else {
        // Swipe left -> próximo
        this.next();
      }
    }
    
    // Reset
    this.touch.isDragging = false;
    this.touch.startX = 0;
    this.touch.endX = 0;
    this.touch.startY = 0;
    this.touch.endY = 0;
    
    // Resetar autoplay
    this.resetAutoplay();
  }
  
  // ============================================
  // KEYBOARD
  // ============================================
  
  /**
   * Handler para navegação por teclado
   * @param {KeyboardEvent} e - Evento
   */
  handleKeydown(e) {
    if (!this.state.isOpen) return;
    
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        this.prev();
        break;
        
      case 'ArrowRight':
        e.preventDefault();
        this.next();
        break;
        
      case ' ':
      case 'Enter':
        e.preventDefault();
        this.toggleAutoplay();
        break;
        
      case 'Escape':
        e.preventDefault();
        this.close();
        break;
        
      case 'Home':
        e.preventDefault();
        this.goTo(0);
        break;
        
      case 'End':
        e.preventDefault();
        this.goTo(this.config.photos.length - 1);
        break;
    }
  }
  
  // ============================================
  // UI UPDATES
  // ============================================
  
  /**
   * Atualiza os indicadores (contador)
   */
  updateIndicators() {
    if (!this.elements.counter) return;
    
    const current = this.state.currentIndex + 1;
    const total = this.config.photos.length;
    
    this.elements.counter.textContent = `${current} / ${total}`;
  }
  
  /**
   * Atualiza o botão play/pause
   */
  updatePlayButton() {
    if (!this.elements.btnPlay) return;
    
    if (this.state.isPlaying) {
      this.elements.btnPlay.classList.add('playing');
      this.elements.btnPlay.setAttribute('aria-label', 'Pausar apresentação automática');
    } else {
      this.elements.btnPlay.classList.remove('playing');
      this.elements.btnPlay.setAttribute('aria-label', 'Iniciar apresentação automática');
    }
  }
  
  /**
   * Mostra o loading spinner
   */
  showLoading() {
    if (!this.elements.loading) return;
    this.elements.loading.classList.add('active');
  }
  
  /**
   * Esconde o loading spinner
   */
  hideLoading() {
    if (!this.elements.loading) return;
    this.elements.loading.classList.remove('active');
  }
  
  // ============================================
  // UTILITIES
  // ============================================
  
  /**
   * Normaliza um índice para loop circular
   * @param {number} index - Índice a normalizar
   * @returns {number} Índice normalizado
   */
  getValidIndex(index) {
    const total = this.config.photos.length;
    
    if (this.config.loop) {
      // Loop circular
      if (index < 0) return total - 1;
      if (index >= total) return 0;
    } else {
      // Clamp entre 0 e total-1
      if (index < 0) return 0;
      if (index >= total) return total - 1;
    }
    
    return index;
  }
  
  /**
   * Valida se um índice é válido
   * @param {number} index - Índice a validar
   * @returns {boolean} True se válido
   */
  isValidIndex(index) {
    return index >= 0 && index < this.config.photos.length;
  }
}

// Expor globalmente
window.FullscreenSlideshow = FullscreenSlideshow;

// Made with Bob
