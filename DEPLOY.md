# 🚀 Guia de Deploy - GitHub Pages

Este guia mostra como fazer o deploy da galeria de pré-wedding no GitHub Pages.

## 📋 Pré-requisitos

- Conta no GitHub
- Git instalado no seu computador
- Projeto completo com todas as fotos

## 🔧 Passo a Passo

### 1. Criar Repositório no GitHub

1. Acesse [GitHub](https://github.com) e faça login
2. Clique no botão **"New"** ou **"+"** → **"New repository"**
3. Configure o repositório:
   - **Repository name:** `my-pre-wedding-gallery` (ou nome de sua escolha)
   - **Description:** "Galeria de fotos de pré-wedding"
   - **Visibility:** Public (necessário para GitHub Pages gratuito)
   - **NÃO** marque "Initialize with README" (já temos um)
4. Clique em **"Create repository"**

### 2. Inicializar Git Localmente

Abra o terminal na pasta do projeto e execute:

```bash
# Inicializar repositório Git
git init

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "Initial commit: Pre-wedding gallery website"

# Renomear branch para main
git branch -M main
```

### 3. Conectar ao GitHub

Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub:

```bash
# Adicionar remote
git remote add origin https://github.com/SEU-USUARIO/my-pre-wedding-gallery.git

# Fazer push
git push -u origin main
```

**Nota:** Se solicitado, faça login com suas credenciais do GitHub.

### 4. Configurar GitHub Pages

1. No GitHub, vá para o repositório que você acabou de criar
2. Clique em **"Settings"** (Configurações)
3. No menu lateral, clique em **"Pages"**
4. Em **"Source"**, selecione:
   - **Branch:** `main`
   - **Folder:** `/ (root)`
5. Clique em **"Save"**

### 5. Aguardar Deploy

- O GitHub Pages levará alguns minutos para fazer o deploy
- Você verá uma mensagem: "Your site is ready to be published at..."
- Aguarde até aparecer: "Your site is live at..."

### 6. Acessar Seu Site

Seu site estará disponível em:
```
https://SEU-USUARIO.github.io/my-pre-wedding-gallery/
```

## 🔄 Atualizações Futuras

Para atualizar o site após fazer mudanças:

```bash
# Adicionar arquivos modificados
git add .

# Fazer commit com mensagem descritiva
git commit -m "Descrição das mudanças"

# Enviar para GitHub
git push
```

O GitHub Pages atualizará automaticamente em alguns minutos.

## 🌐 Domínio Personalizado (Opcional)

### Configurar Domínio Próprio

1. Compre um domínio (ex: GoDaddy, Namecheap, Registro.br)
2. No GitHub Pages settings, adicione seu domínio em **"Custom domain"**
3. Configure os DNS do seu domínio:

**Para domínio raiz (exemplo.com):**
```
Type: A
Host: @
Value: 185.199.108.153
Value: 185.199.109.153
Value: 185.199.110.153
Value: 185.199.111.153
```

**Para subdomínio (www.exemplo.com):**
```
Type: CNAME
Host: www
Value: SEU-USUARIO.github.io
```

4. Marque **"Enforce HTTPS"** no GitHub Pages

## ✅ Checklist de Deploy

- [ ] Repositório criado no GitHub
- [ ] Git inicializado localmente
- [ ] Código enviado para GitHub
- [ ] GitHub Pages configurado
- [ ] Site acessível online
- [ ] Todas as imagens carregando corretamente
- [ ] Testado em diferentes dispositivos
- [ ] Testado em diferentes navegadores

## 🐛 Troubleshooting

### Site não carrega

**Problema:** Página 404 ou em branco

**Soluções:**
1. Verifique se o GitHub Pages está ativado em Settings → Pages
2. Confirme que a branch está configurada como `main`
3. Aguarde alguns minutos - o deploy pode demorar
4. Limpe o cache do navegador (Ctrl+Shift+R)

### Imagens não aparecem

**Problema:** Fotos não carregam

**Soluções:**
1. Verifique se a pasta `assets/my-pre-wedding/` foi enviada ao GitHub
2. Confirme que os nomes dos arquivos em `js/gallery.js` estão corretos
3. Verifique se os caminhos são relativos (não absolutos)
4. Abra o Console do navegador (F12) para ver erros

### Erro 404 ao navegar

**Problema:** Links quebrados

**Soluções:**
1. Use caminhos relativos, não absolutos
2. Não use `file://` - sempre teste com servidor local
3. Verifique se todos os arquivos foram commitados

## 📊 Monitoramento

### Google Analytics (Opcional)

Para adicionar analytics, insira antes do `</head>` no `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

Substitua `GA_MEASUREMENT_ID` pelo seu ID do Google Analytics.

## 🔒 Segurança

### Boas Práticas

- ✅ Use HTTPS (ativado automaticamente no GitHub Pages)
- ✅ Não commite informações sensíveis
- ✅ Mantenha o repositório público para GitHub Pages gratuito
- ✅ Revise o código antes de fazer push

## 📱 Compartilhamento

Após o deploy, compartilhe seu site:

- 📧 Email
- 💬 WhatsApp
- 📱 Redes sociais
- 💌 Convites digitais

**Dica:** Crie um QR Code apontando para o site para facilitar o acesso!

## 🎉 Pronto!

Sua galeria de pré-wedding está online e acessível para todos!

Para dúvidas ou problemas, consulte:
- [Documentação do GitHub Pages](https://docs.github.com/pages)
- [Guia de Git](https://git-scm.com/doc)

---

**Desenvolvido com ❤️ para celebrar momentos especiais**