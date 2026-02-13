/**
 * Parallax Storytelling
 * Fotos aparecem com animações parallax de diferentes direções
 * Intercaladas com textos românticos
 * 
 * @author Bob
 * @version 1.0.0
 */

class ParallaxStorytelling {
  constructor(options = {}) {
    this.config = {
      photos: options.photos || [],
      startIndex: 10, // Começar da foto 11 (índice 10)
      sectionSelector: '.parallax-storytelling-section',
      onPhotoClick: options.onPhotoClick || null
    };
    
    // Textos românticos para intercalar
    this.loveTexts = [
      "Cada momento ao seu lado é uma eternidade de felicidade",
      "Nosso amor é a história mais bonita que já vivi",
      "Você é meu para sempre",
      "Juntos somos mais fortes, juntos somos um",
      "O amor que sinto por você cresce a cada dia",
      "Você é minha paz em meio ao caos",
      "Nossos sorrisos contam nossa história",
      "Com você, encontrei meu lar",
      "Cada olhar seu é uma promessa de amor eterno",
      "Você é meu sonho que se tornou realidade",
      "Nosso amor é infinito como o universo",
      "Ao seu lado, tudo faz sentido",
      "Você é a razão do meu sorriso",
      "Juntos escrevemos nossa história de amor",
      "Meu coração é seu para sempre"
    ];
    
    // Direções de animação
    this.animations = [
      'from-bottom',
      'from-left',
      'from-right',
      'from-top',
      'fade-in',
      'scale-in'
    ];
    
    this.elements = {
      section: null,
      items: []
    };
    
    this.init();
  }
  
  /**
   * Inicializa o storytelling parallax
   */
  init() {
    console.log('💕 Initializing Parallax Storytelling...');
    
    this.elements.section = document.querySelector(this.config.sectionSelector);
    
    if (!this.elements.section) {
      console.error('❌ Parallax section not found');
      return;
    }
    
    this.createStorytellingContent();
    this.setupScrollAnimations();
    
    console.log('✅ Parallax Storytelling initialized');
  }
  
  /**
   * Cria o conteúdo do storytelling
   */
  createStorytellingContent() {
    const remainingPhotos = this.config.photos.slice(this.config.startIndex);
    let textIndex = 0;
    let animationIndex = 0;
    
    remainingPhotos.forEach((photo, index) => {
      const actualIndex = this.config.startIndex + index;
      
      // A cada 4 fotos, adicionar um texto
      if (index > 0 && index % 4 === 0) {
        const textBlock = this.createTextBlock(this.loveTexts[textIndex % this.loveTexts.length]);
        this.elements.section.appendChild(textBlock);
        textIndex++;
      }
      
      // Criar bloco de foto
      const photoBlock = this.createPhotoBlock(
        photo, 
        actualIndex,
        this.animations[animationIndex % this.animations.length]
      );
      this.elements.section.appendChild(photoBlock);
      this.elements.items.push(photoBlock);
      
      animationIndex++;
    });
    
    console.log(`✅ Created ${this.elements.items.length} parallax items with ${textIndex} text blocks`);
  }
  
  /**
   * Cria um bloco de texto romântico
   */
  createTextBlock(text) {
    const block = document.createElement('div');
    block.className = 'parallax-text-block';
    block.setAttribute('data-animation', 'fade-in');
    
    const content = document.createElement('div');
    content.className = 'parallax-text-content';
    
    const quote = document.createElement('p');
    quote.className = 'parallax-quote';
    quote.textContent = `"${text}"`;
    
    const heart = document.createElement('div');
    heart.className = 'parallax-heart';
    heart.innerHTML = '💕';
    
    content.appendChild(quote);
    content.appendChild(heart);
    block.appendChild(content);
    
    return block;
  }
  
  /**
   * Cria um bloco de foto com animação parallax
   */
  createPhotoBlock(photo, index, animation) {
    const block = document.createElement('div');
    block.className = 'parallax-photo-block';
    block.setAttribute('data-animation', animation);
    block.setAttribute('data-index', index);
    
    const container = document.createElement('div');
    container.className = 'parallax-photo-container';
    
    const img = document.createElement('img');
    const photoPath = typeof photo === 'string' 
      ? `assets/my-pre-wedding/${photo}` 
      : photo.src;
    
    img.src = photoPath;
    img.alt = typeof photo === 'string' 
      ? `Foto ${index + 1}` 
      : (photo.alt || `Foto ${index + 1}`);
    img.loading = 'lazy';
    img.className = 'parallax-photo';
    
    container.appendChild(img);
    block.appendChild(container);
    
    // Click para abrir slideshow
    block.addEventListener('click', () => {
      if (typeof this.config.onPhotoClick === 'function') {
        this.config.onPhotoClick(index);
      }
    });
    
    return block;
  }
  
  /**
   * Configura animações baseadas no scroll
   */
  setupScrollAnimations() {
    // Usar Intersection Observer para animar quando elementos entram na viewport
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2 // 20% visível
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);
    
    // Observar todos os blocos (fotos e textos)
    const allBlocks = this.elements.section.querySelectorAll('.parallax-photo-block, .parallax-text-block');
    allBlocks.forEach(block => observer.observe(block));
    
    console.log(`✅ Observing ${allBlocks.length} parallax blocks`);
  }
  
  /**
   * Destrói o storytelling
   */
  destroy() {
    if (this.elements.section) {
      this.elements.section.innerHTML = '';
    }
    this.elements.items = [];
    console.log('🗑️ Parallax Storytelling destroyed');
  }
}

// Exportar para uso global
window.ParallaxStorytelling = ParallaxStorytelling;

console.log('📦 parallax-storytelling.js loaded');

// Made with Bob
