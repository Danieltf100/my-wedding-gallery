# 💍 Pre-Wedding Gallery

Uma galeria de fotos minimalista e elegante para exibir momentos especiais de pré-wedding, construída com tecnologias modernas e otimizada para GitHub Pages.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Características

- 🎨 **Design Minimalista** - Foco total nas fotografias com estética clean e elegante
- 🌊 **Smooth Scroll** - Navegação suave e fluida com Lenis
- ✨ **Animações Avançadas** - Transições sofisticadas com GSAP e ScrollTrigger
- 🎠 **Carrossel Hero** - Destaque para as melhores fotos com Swiper
- 📱 **Mobile-First** - Design responsivo que funciona perfeitamente em todos os dispositivos
- 🖼️ **Lightbox Completo** - Visualização ampliada com navegação e gestures touch
- ⚡ **Performance Otimizada** - Lazy loading, Intersection Observer e otimizações de renderização
- 🎯 **SEO Ready** - Meta tags, Open Graph e estrutura semântica

## 🚀 Tecnologias

- **[Lenis](https://github.com/studio-freight/lenis)** - Smooth scroll de alta performance
- **[GSAP](https://greensock.com/gsap/)** - Biblioteca de animações profissional
- **[Swiper](https://swiperjs.com/)** - Carrossel moderno e touch-friendly
- **HTML5 Semântico** - Estrutura acessível e bem organizada
- **CSS3 Moderno** - Grid, Flexbox, Custom Properties e animações
- **JavaScript ES6+** - Código modular e orientado a objetos

## 📁 Estrutura do Projeto

```
my-insta/
├── index.html              # Página principal
├── css/
│   └── style.css          # Estilos principais
├── js/
│   ├── main.js            # Integração Lenis + GSAP + Swiper
│   ├── gallery.js         # Gerenciamento da galeria e lazy loading
│   └── lightbox.js        # Modal de visualização ampliada
├── assets/
│   └── my-pre-wedding/    # 71 fotos de pré-wedding
└── README.md              # Este arquivo
```

## 🎨 Design System

### Paleta de Cores
- **Primária:** `#FFFFFF` (Branco puro)
- **Secundária:** `#F8F8F8` (Off-white)
- **Texto:** `#2C2C2C` (Cinza escuro)
- **Accent:** `#D4AF37` (Dourado sutil)
- **Borders:** `#E5E5E5` (Cinza claro)

### Tipografia
- **Headings:** Playfair Display (serif elegante)
- **Body:** Inter (sans-serif clean)

### Espaçamento
Sistema baseado em múltiplos de 8px para consistência visual.

## 🛠️ Instalação e Uso

### Opção 1: Uso Local

1. **Clone o repositório:**
```bash
git clone https://github.com/seu-usuario/my-pre-wedding-gallery.git
cd my-pre-wedding-gallery
```

2. **Abra o arquivo `index.html` em um navegador:**
```bash
# No Windows
start index.html

# No macOS
open index.html

# No Linux
xdg-open index.html
```

Ou use um servidor local:
```bash
# Com Python 3
python -m http.server 8000

# Com Node.js (http-server)
npx http-server

# Com PHP
php -S localhost:8000
```

3. **Acesse no navegador:**
```
http://localhost:8000
```

### Opção 2: Deploy no GitHub Pages

1. **Crie um repositório no GitHub**

2. **Faça o push do código:**
```bash
git init
git add .
git commit -m "Initial commit: Pre-wedding gallery"
git branch -M main
git remote add origin https://github.com/seu-usuario/my-pre-wedding-gallery.git
git push -u origin main
```

3. **Configure o GitHub Pages:**
   - Vá em **Settings** → **Pages**
   - Em **Source**, selecione branch `main` e pasta `/ (root)`
   - Clique em **Save**

4. **Acesse seu site:**
```
https://seu-usuario.github.io/my-pre-wedding-gallery
```

## 📸 Adicionando Suas Próprias Fotos

1. **Substitua as fotos** na pasta `assets/my-pre-wedding/`

2. **Atualize a lista de fotos** em `js/gallery.js`:
```javascript
const photos = [
    'sua-foto-1.jpg',
    'sua-foto-2.jpg',
    // ... adicione todas as suas fotos
];
```

3. **Atualize as fotos do carrossel** em `index.html`:
```html
<div class="swiper-slide">
    <img data-src="assets/my-pre-wedding/sua-foto-destaque.jpg" alt="Descrição">
</div>
```

## ⚙️ Configurações

### Ajustar Velocidade do Smooth Scroll

Em `js/main.js`, modifique a configuração do Lenis:
```javascript
lenis = new Lenis({
    duration: 1.2,  // Aumente para mais lento, diminua para mais rápido
    // ...
});
```

### Modificar Autoplay do Carrossel

Em `js/main.js`, ajuste o Swiper:
```javascript
autoplay: {
    delay: 5000,  // Tempo em milissegundos entre slides
    // ...
}
```

### Personalizar Cores

Em `css/style.css`, modifique as variáveis CSS:
```css
:root {
    --color-accent: #D4AF37;  /* Sua cor de destaque */
    /* ... outras cores */
}
```

## 🎯 Funcionalidades

### Hero Section
- Título minimalista com animação de entrada
- Scroll indicator animado
- Gradiente sutil de fundo

### Featured Carousel
- 8 fotos em destaque
- Efeito fade entre slides
- Autoplay com pausa ao hover
- Navegação por setas e pagination
- Suporte a teclado (← →)

### Gallery Grid
- Layout responsivo (1/2/3 colunas)
- Lazy loading inteligente
- Animações de fade-in ao scroll
- Efeito parallax sutil
- Hover com zoom suave

### Lightbox
- Visualização em tela cheia
- Navegação prev/next
- Contador de fotos
- Swipe gestures para mobile
- Fechar com ESC ou clique fora
- Transições suaves

## 📱 Responsividade

### Breakpoints
- **Mobile:** < 768px (1 coluna)
- **Tablet:** 768px - 1024px (2 colunas)
- **Desktop:** > 1024px (3 colunas)
- **Large Desktop:** > 1440px (espaçamento aumentado)

## ⚡ Performance

### Otimizações Implementadas
- ✅ Lazy loading de imagens
- ✅ Intersection Observer para animações
- ✅ CSS containment para grid items
- ✅ Debounce em eventos de resize
- ✅ Preload de fontes críticas
- ✅ Scripts com defer
- ✅ Smooth scroll desabilitado em touch devices

### Métricas Esperadas
- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1

## 🐛 Troubleshooting

### As imagens não carregam
- Verifique se os caminhos em `js/gallery.js` estão corretos
- Confirme que as imagens estão na pasta `assets/my-pre-wedding/`
- Verifique o console do navegador para erros

### Animações não funcionam
- Certifique-se de que os CDNs estão acessíveis
- Verifique se há erros no console
- Teste em um navegador moderno (Chrome, Firefox, Safari, Edge)

### Smooth scroll não funciona
- Verifique se o Lenis foi carregado corretamente
- Teste desabilitando extensões do navegador
- Confirme que JavaScript está habilitado

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Melhorar a documentação
- Enviar pull requests

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ para celebrar momentos especiais.

## 🙏 Agradecimentos

- [Lenis](https://github.com/studio-freight/lenis) por Studio Freight
- [GSAP](https://greensock.com/) por GreenSock
- [Swiper](https://swiperjs.com/) por Vladimir Kharlampidi
- Comunidade open source

---

**Nota:** Este projeto foi criado para ser hospedado no GitHub Pages e funciona 100% no lado do cliente (sem backend necessário).

Para dúvidas ou suporte, abra uma issue no repositório.

Aproveite sua galeria! 📸✨