# 🎨 Santana Tattoo Studio - Estrutura do Projeto

## 📁 Estrutura de Diretórios

```
SantanaTatoo/
├── 📄 Tatoo.html          # Página principal do site (Single Page Application)
├── 📄 favicon.ico         # Ícone do navegador
├── 📄 .hintrc             # Configuração do HTMLHint
├── 📄 Js.txt              # Referência de JavaScript (arquivo antigo)
│
├── 📂 css/                # Estilos CSS
│   └── style.css          # Folha de estilos principal
│
├── 📂 js/                 # Scripts JavaScript
│   ├── script.js          # Lógica principal da aplicação
│   └── sw.js              # Service Worker (PWA offline)
│
├── 📂 icons/              # Ícones PWA
│   ├── icon-192x192.svg   # Ícone 192x192px
│   └── icon-512x512.svg   # Ícone 512x512px
│
├── 📂 assets/             # Recursos da aplicação
│   └── Imagens/
│       └── Dácio Santana.jpg  # Foto do artista
│
└── 📂 config/             # Arquivos de configuração
    ├── manifests.json     # Configuração PWA
    ├── robots.txt         # Configuração para buscadores
    ├── sitemap.xml        # Mapa do site (SEO)
    ├── humans.txt         # Créditos do site
    └── .htaccess          # Configuração do servidor Apache
```

## 🚀 Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, jQuery
- **PWA**: Service Workers, Web App Manifest
- **Design**: Responsivo, Mobile-first
- **Fontes**: Google Fonts (Inter, Playfair Display, Montserrat)
- **Ícones**: Font Awesome 6.4.0
- **Imagens**: Unsplash API

## 📝 Arquivo HTML Principal

O arquivo **Tatoo.html** contém:
- Estrutura HTML5 semântica
- Referências aos arquivos CSS e JS organizados
- Componentes: Menu lateral, Seções (Início, Sobre, Galeria, Depoimentos, Contato)
- Chatbot interativo
- Footer com informações de contato

## 🎯 Componentes Principais

### 1. **Menu Lateral Expansível**
   - Expande ao passar o mouse
   - Navegação em abas
   - Botão WhatsApp flutuante

### 2. **Seção Início (Hero)**
   - Background paralaxe
   - CTA (Call-to-Action) buttons
   - Animações de entrada

### 3. **Galeria de Tatuagens**
   - Filtros por categoria (Realismo, Tradicional, Geométrico, Lettering)
   - Cards animados
   - Lightbox para visualizar imagens

### 4. **Chatbot Inteligente**
   - 4 opções principais de menu
   - Reconhecimento de palavras-chave
   - Galeria interativa dentro do chat
   - Navegação por teclado e mouse

### 5. **Depoimentos (Slider)**
   - Auto-rotate a cada 8 segundos
   - Controles de navegação
   - Avatares com classificação

### 6. **Contato**
   - Links diretos (WhatsApp, Instagram)
   - Informações do estúdio
   - Integração com Google Maps

## ⚙️ Configuração

### Service Worker (PWA)
Arquivo: `js/sw.js`
- Cache de arquivos críticos
- Modo offline
- Network-first strategy
- Sincronização em background (opcional)

### Manifest PWA
Arquivo: `config/manifests.json`
- Nome da aplicação
- Ícones (192x192 e 512x512)
- Cor de tema
- Modo display: standalone

### Configuração SEO
- `config/robots.txt` - Instruções para buscadores
- `config/sitemap.xml` - Mapa do site
- `config/humans.txt` - Créditos do projeto
- Meta tags no HTML (Open Graph, Schema.org)

## 📱 Responsividade

Breakpoints configurados:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: Até 767px

## 🔐 Segurança & Performance

- ✅ HTTPS recomendado
- ✅ Service Worker para cache eficiente
- ✅ Imagens otimizadas (lazy loading)
- ✅ Minificação de CSS/JS recomendada
- ✅ CORS habilitado para fontes externas

## 🛠️ Como Usar

### Desenvolvimento Local
1. Abra `Tatoo.html` no navegador
2. Atualize os arquivos em suas respectivas pastas
3. O navegador carregará automaticamente as mudanças

### Deploy
1. Copie toda a pasta `SantanaTatoo` para seu servidor
2. Configure HTTPS no servidor
3. Ative o Service Worker (já incluso)
4. Configure o arquivo `.htaccess` para seu servidor Apache

## 📞 Contato

- **WhatsApp**: (38) 99826-4503
- **Instagram**: @santana_tatt0
- **Email**: contato@santanatattoo.com
- **Localização**: Rua Cariacica, 35 - Diamantina/MG

## 📄 Licença

Todos os direitos reservados © 2024 Santana Tattoo Studio

---

**Última atualização**: Fevereiro 2026
**Desenvolvedor**: Assistente AI (Copilot)
