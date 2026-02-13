# My Pre-Wedding Gallery

Galeria de fotos de pré-casamento com **scroll horizontal estilo Apple** e **slideshow fullscreen mobile-first**.

## 🎯 Características

### 🍎 Galeria Horizontal (Apple Style) - NOVO!
- ✅ **Scroll Vertical → Movimento Horizontal**: Role a página verticalmente e as fotos se movem horizontalmente
- ✅ **Efeito Parallax**: Fotos ganham escala e opacidade baseado na posição
- ✅ **Barra de Progresso**: Indicador visual do progresso na galeria
- ✅ **Click to Fullscreen**: Clique em qualquer foto para abrir no slideshow fullscreen
- ✅ **Mobile-First**: Otimizado para touch e scroll em dispositivos móveis
- ✅ **Performance**: RequestAnimationFrame, throttling, lazy loading
- ✅ **Responsivo**: Adapta tamanho das fotos para mobile (80vw), tablet (60vw), desktop (50vw)

### 🎬 Slideshow Fullscreen
- ✅ **Mobile-First**: Experiência otimizada para dispositivos móveis
- ✅ **Gestos Swipe**: Navegação natural por toque (esquerda/direita)
- ✅ **Navegação por Teclado**: Setas, Space, Escape, Home, End
- ✅ **Autoplay**: Reprodução automática com controle play/pause
- ✅ **Preloading Inteligente**: Carrega próximas 3 fotos em background
- ✅ **Transições Suaves**: Fade de 600ms com GPU acceleration
- ✅ **Indicadores**: Contador de fotos (ex: 5/71)
- ✅ **Acessibilidade**: ARIA labels, focus trap, screen reader support
- ✅ **Performance**: Lazy loading real, passive listeners, requestAnimationFrame

### Tecnologias
- **HTML5**: Semântico e acessível
- **CSS3**: Mobile-first, variáveis CSS, animações GPU-accelerated
- **JavaScript ES6**: Classes, Promises, Sets, Arrow functions
- **GSAP 3.12.5**: Animações do hero
- **Lenis 1.0.42**: Smooth scroll

## 📱 Compatibilidade

### Mobile
- iOS Safari 12+
- Chrome Android 80+
- Touch gestures nativos

### Desktop
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🚀 Como Usar

### Experiência Completa
1. **Hero Section**: Clique em "Ver Galeria" para abrir slideshow fullscreen
2. **Scroll Down**: Role a página para ver a galeria horizontal estilo Apple
3. **Galeria Horizontal**:
   - Role verticalmente para mover as fotos horizontalmente
   - Clique em qualquer foto para abrir no slideshow fullscreen
   - Observe os efeitos parallax e a barra de progresso

### Abrir Slideshow Programaticamente
```javascript
// Abrir na primeira foto
window.slideshow.open(0);

// Abrir em foto específica
window.slideshow.open(10);
```

### Navegação no Slideshow
- **Mobile**: Swipe esquerda/direita
- **Desktop**:
  - Setas ← → para navegar
  - Space/Enter para play/pause
  - Escape para fechar
  - Home/End para primeira/última foto
  - Clique nos botões prev/next

### Controles Programáticos
```javascript
// Navegar
window.slideshow.next();
window.slideshow.prev();
window.slideshow.goTo(10);

// Autoplay
window.slideshow.toggleAutoplay();
window.slideshow.startAutoplay();
window.slideshow.stopAutoplay();

// Fechar
window.slideshow.close();
```

## 📂 Estrutura do Projeto

```
my-insta/
├── index.html                  # Página principal com galeria horizontal + slideshow
├── test-final.html             # Teste completo sem CDNs
├── test-debug-simple.html      # Debug visual com logs
├── debug.html                  # Diagnóstico detalhado
├── index-simple.html           # Versão minimalista
├── css/
│   └── style.css              # Estilos (hero + galeria horizontal + slideshow)
├── js/
│   ├── gallery.js             # Dados das fotos (71 fotos)
│   ├── slideshow.js           # Classe FullscreenSlideshow
│   ├── horizontal-gallery.js  # Classe HorizontalGallery (Apple style)
│   └── main.js                # Inicialização e orquestração
├── assets/
│   └── my-pre-wedding/        # 71 fotos JPG
├── README.md                  # Este arquivo
├── TESTING.md                 # Guia de testes
├── TROUBLESHOOTING.md         # Guia de resolução de problemas
└── DEPLOY.md                  # Guia de deploy
```

## 🎨 Customização

### Configurações do Slideshow
Edite em `js/main.js`:
```javascript
new FullscreenSlideshow({
  photos: photos,           // Array de fotos
  autoplay: true,           // Autoplay ativado
  autoplayDelay: 5000,      // 5 segundos entre fotos
  transition: 'fade',       // Tipo de transição
  preloadCount: 3,          // Pré-carregar 3 fotos
  loop: true,               // Loop circular
  keyboard: true,           // Navegação por teclado
  touch: true               // Gestos touch
});
```

### Estilos
Variáveis CSS em `css/style.css`:
```css
:root {
  --slideshow-transition-duration: 600ms;
  --slideshow-control-size-mobile: 48px;
  --slideshow-control-size-desktop: 56px;
  --autoplay-delay: 5000ms;
}
```

## ♿ Acessibilidade

- ✅ **WCAG 2.1 Level AA** compliant
- ✅ **Navegação por teclado** completa
- ✅ **Screen readers** suportados
- ✅ **Focus trap** dentro do slideshow
- ✅ **ARIA labels** em todos os controles
- ✅ **Reduced motion** respeitado

## ⚡ Performance

- ✅ **Lazy loading**: Apenas slide atual + próximos 3
- ✅ **GPU acceleration**: Transform e opacity
- ✅ **Passive listeners**: Scroll performance
- ✅ **RequestAnimationFrame**: Animações suaves
- ✅ **Staggered preloading**: 200ms delay entre slides

## 🧪 Testes

Consulte o arquivo `TESTING.md` para checklist completo de testes.

### Testes Rápidos
```javascript
// Abrir console (F12) e testar:
window.slideshow.open(0);      // Abrir slideshow
window.slideshow.next();       // Próxima foto
window.slideshow.prev();       // Foto anterior
window.slideshow.goTo(10);     // Ir para foto 10
window.slideshow.close();      // Fechar
```

## 📝 Licença

Projeto pessoal - Galeria de fotos de pré-casamento.

## 🙏 Créditos

- Desenvolvimento: Bob (AI Assistant)
- Bibliotecas: GSAP, Lenis
- Fotos: 71 imagens de pré-casamento