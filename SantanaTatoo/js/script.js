// ========== DADOS DO SISTEMA ==========
const dados = {
    tatuagens: [
        { id: 1, categoria: 'realismo', titulo: 'Realismo Animal', descricao: 'Leão em preto e cinza', preco: 1200, popular: true },
        { id: 2, categoria: 'tradicional', titulo: 'Tradicional Naval', descricao: 'Âncora com rosas', preco: 800, popular: false },
        { id: 3, categoria: 'geometrico', titulo: 'Geométrico Mandala', descricao: 'Padrões simétricos', preco: 1500, popular: true },
        { id: 4, categoria: 'lettering', titulo: 'Lettering Inspiracional', descricao: 'Frase em caligrafia', preco: 600, popular: false },
        { id: 5, categoria: 'tradicional', titulo: 'Floral Tradicional', descricao: 'Rosa com espinhos', preco: 900, popular: true },
        { id: 6, categoria: 'realismo', titulo: 'Retrato Realista', descricao: 'Retrato em preto e cinza', preco: 2000, popular: true },
        { id: 7, categoria: 'geometrico', titulo: 'Geométrico Tribal', descricao: 'Padrões tribais', preco: 1300, popular: false },
        { id: 8, categoria: 'realismo', titulo: 'Realismo Flores', descricao: 'Flores coloridas', preco: 1100, popular: false },
        { id: 9, categoria: 'lettering', titulo: 'Lettering Script', descricao: 'Caligrafia cursiva', preco: 700, popular: true }
    ],
    
    imagensTatuagens: {
        realismo: [
            { url: 'https://images.unsplash.com/photo-1553501833-ee8c0c443b03?q=80&w=1974&auto=format&fit=crop', titulo: 'Realismo Animal - Leão', descricao: 'Tatuagem realista de leão em preto e cinza' },
            { url: 'https://images.unsplash.com/photo-1611432579683-b3a1a83bdc74?q=80&w=1974&auto=format&fit=crop', titulo: 'Retrato Realista', descricao: 'Retrato em preto e cinza com sombras' },
            { url: 'https://images.unsplash.com/photo-1586290874409-eec0e00a8c4d?q=80&w=1974&auto=format&fit=crop', titulo: 'Flores Realistas', descricao: 'Flores coloridas com detalhes realistas' }
        ],
        tradicional: [
            { url: 'https://images.unsplash.com/photo-1611432579699-484f7990b127?q=80&w=2070&auto=format&fit=crop', titulo: 'Tradicional Naval', descricao: 'Âncora com rosas e fitas' },
            { url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1974&auto=format&fit=crop', titulo: 'Floral Tradicional', descricao: 'Rosa com espinhos e folhas' },
            { url: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=1974&auto=format&fit=crop', titulo: 'Águia Tradicional', descricao: 'Águia com bandeira e elementos tradicionais' }
        ],
        geometrico: [
            { url: 'https://images.unsplash.com/photo-1556228575427-c5d63c06f1c5?q=80&w=1974&auto=format&fit=crop', titulo: 'Mandala Geométrica', descricao: 'Padrões simétricos e geométricos' },
            { url: 'https://images.unsplash.com/photo-1562346903-9b0c464b8e8a?q=80&w=1974&auto=format&fit=crop', titulo: 'Geométrico Tribal', descricao: 'Padrões tribais geométricos' },
            { url: 'https://images.unsplash.com/photo-1558645887-1d30b94e4d1d?q=80&w=1974&auto=format&fit=crop', titulo: 'Geométrico Abstrato', descricao: 'Formas abstratas geométricas' }
        ],
        lettering: [
            { url: 'https://images.unsplash.com/photo-1547841241-57a4c5c7c525?q=80&w=1974&auto=format&fit=crop', titulo: 'Lettering Inspiracional', descricao: 'Frase em caligrafia artística' },
            { url: 'https://images.unsplash.com/photo-1576402187878-974f70c890a5?q=80&w=1974&auto=format&fit=crop', titulo: 'Lettering Script', descricao: 'Caligrafia cursiva e elegante' },
            { url: 'https://images.unsplash.com/photo-1569514003978-fb2287c4cb1b?q=80&w=1974&auto=format&fit=crop', titulo: 'Lettering Gótico', descricao: 'Fonte gótica com detalhes' }
        ]
    },
    
    descricoesCategorias: {
        realismo: "Tatuagens realistas com detalhes impressionantes, sombreamento perfeito e efeitos 3D que fazem as imagens ganharem vida na pele.",
        tradicional: "Estilo clássico e atemporal com cores vibrantes, traços marcantes e símbolos icônicos que nunca saem de moda.",
        geometrico: "Padrões precisos, formas simétricas e designs matemáticos que criam composições visuais impressionantes e harmoniosas.",
        lettering: "Caligrafia artística, tipografia criativa e frases significativas transformadas em obras de arte permanentes na pele."
    },
    
    depoimentos: [
        {
            nome: "Maria Silva",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=1887&auto=format&fit=crop",
            tipo: "Primeira tatuagem",
            texto: "Fiz minha primeira tatuagem com o Dácio e fiquei extremamente satisfeita! Profissionalismo, cuidado com os detalhes e um ambiente super limpo e organizado. Recomendo muito!",
            rating: 5
        },
        {
            nome: "João Santos",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop",
            tipo: "Tatuagem nas costas",
            texto: "Excelente trabalho! O Dácio capturou exatamente o que eu queria e transformou em uma obra de arte. Atendimento impecável e muita atenção aos detalhes. Já estou planejando a próxima!",
            rating: 5
        },
        {
            nome: "Carlos Oliveira",
            avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005-128?q=80&w=2070&auto=format&fit=crop",
            tipo: "Agendamento via Chatbot",
            texto: "O processo de agendamento pelo chatbot foi super simples! Escolhi o estilo, confirmei o valor e gerei o PIX. Em menos de 5 minutos minha tatuagem estava agendada!",
            rating: 5
        },
        {
            nome: "Ana Costa",
            avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop",
            tipo: "Cover-up",
            texto: "Transformei uma tatuagem antiga em uma obra de arte incrível! O Dácio foi super atencioso e o resultado superou todas as expectativas. Processo totalmente profissional!",
            rating: 5
        }
    ]
};

// ========== CLASSE PRINCIPAL DO APLICATIVO ==========
class SantanaTattooApp {
    constructor() {
        this.secaoAtual = 'inicio';
        this.depoimentoAtual = 0;
        this.init();
    }
    
    init() {
        // Esconder loading screen
        setTimeout(() => {
            $('#loading').addClass('hidden');
        }, 1000);
        
        // Atualizar ano no rodapé
        $('#anoAtual').text(new Date().getFullYear());
        
        // Inicializar navegação
        this.initNavegacao();
        
        // Inicializar galeria
        this.initGaleria();
        
        // Inicializar depoimentos
        this.initDepoimentos();
        
        // Inicializar chatbot
        this.initChatbot();
        
        // Inicializar botão voltar ao topo
        this.initBotaoTopo();
        
        // Inicializar mobile menu
        this.initMobileMenu();
    }
    
    initNavegacao() {
        $('.menu-link, .nav-link').on('click', (e) => {
            e.preventDefault();
            const secao = $(e.currentTarget).data('secao');
            this.navegarPara(secao);
        });
        
        $('.botao[data-secao]').on('click', (e) => {
            const secao = $(e.currentTarget).data('secao');
            this.navegarPara(secao);
        });
        
        $('#whatsappMenuBtn, #whatsappHeroBtn').on('click', () => {
            window.open('https://wa.me/5538998264503?text=Olá Dácio! Gostaria de informações sobre tatuagem.', '_blank');
        });
    }
    
    navegarPara(secao) {
        if (this.secaoAtual === secao) return;
        
        $('.menu-link').removeClass('ativo');
        $(`.menu-link[data-secao="${secao}"]`).addClass('ativo');
        
        $(`#${this.secaoAtual}`).removeClass('ativo');
        $(`#${secao}`).addClass('ativo');
        this.secaoAtual = secao;
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        if (window.innerWidth <= 992) {
            $('#menu').removeClass('active');
        }
    }
    
    initGaleria() {
        this.carregarGaleria('todas');
        
        $('.filtro-btn').on('click', (e) => {
            $('.filtro-btn').removeClass('ativo');
            $(e.currentTarget).addClass('ativo');
            const categoria = $(e.currentTarget).data('filtro');
            this.carregarGaleria(categoria);
        });
    }
    
    carregarGaleria(categoria) {
        const grid = $('#gridGaleria');
        grid.empty();
        
        let tatuagensParaMostrar = [];
        if (categoria === 'todas') {
            tatuagensParaMostrar = dados.tatuagens;
        } else {
            tatuagensParaMostrar = dados.tatuagens.filter(t => t.categoria === categoria);
        }
        
        tatuagensParaMostrar.forEach((tatuagem, index) => {
            const cat = tatuagem.categoria;
            const imagens = dados.imagensTatuagens[cat];
            const imgIndex = index % imagens.length;
            const imagem = imagens[imgIndex];
            
            const cartao = $(`
                <div class="cartao-tatuagem" data-categoria="${cat}">
                    <img src="${imagem.url}" alt="${imagem.titulo}" loading="lazy" width="300" height="350">
                    <div class="overlay-tatuagem">
                        <h4 style="margin-bottom: 5px;">${imagem.titulo}</h4>
                        <p style="font-size: 0.9rem; margin-bottom: 10px;">${imagem.descricao}</p>
                        <small>Categoria: ${cat.charAt(0).toUpperCase() + cat.slice(1)}</small>
                        <div class="d-flex justify-between align-center mt-10">
                            <span style="font-weight: bold; color: var(--ouro);">R$ ${tatuagem.preco.toFixed(2)}</span>
                            ${tatuagem.popular ? '<span style="background: var(--vermelho); color: white; padding: 2px 8px; border-radius: 12px; font-size: 0.7rem;">POPULAR</span>' : ''}
                        </div>
                    </div>
                </div>
            `);
            
            cartao.find('img').on('click', () => {
                window.open(imagem.url, '_blank');
            });
            
            grid.append(cartao);
        });
    }
    
    initDepoimentos() {
        this.carregarDepoimento();
        
        $('#prevDepoimento').on('click', () => {
            this.depoimentoAtual = (this.depoimentoAtual - 1 + dados.depoimentos.length) % dados.depoimentos.length;
            this.carregarDepoimento();
        });
        
        $('#nextDepoimento').on('click', () => {
            this.depoimentoAtual = (this.depoimentoAtual + 1) % dados.depoimentos.length;
            this.carregarDepoimento();
        });
        
        setInterval(() => {
            this.depoimentoAtual = (this.depoimentoAtual + 1) % dados.depoimentos.length;
            this.carregarDepoimento();
        }, 8000);
    }
    
    carregarDepoimento() {
        const slide = $('#depoimentoSlide');
        const depoimento = dados.depoimentos[this.depoimentoAtual];
        
        slide.html(`
            <div class="depoimento-conteudo">
                "${depoimento.texto}"
            </div>
            <div class="depoimento-autor">
                <div class="autor-avatar">
                    <img src="${depoimento.avatar}" alt="${depoimento.nome}" loading="lazy" width="70" height="70">
                </div>
                <div>
                    <h4>${depoimento.nome}</h4>
                    <p style="color: var(--ouro); font-weight: 600; font-size: 0.9rem;">
                        ${depoimento.tipo}
                    </p>
                    <div style="color: var(--ouro);">
                        ${'★'.repeat(depoimento.rating)}${'☆'.repeat(5 - depoimento.rating)}
                    </div>
                </div>
            </div>
        `);
    }
    
    initBotaoTopo() {
        const btnTopo = $('#btnTopo');
        
        $(window).on('scroll', () => {
            if ($(window).scrollTop() > 300) {
                btnTopo.addClass('visivel');
            } else {
                btnTopo.removeClass('visivel');
            }
        });
        
        btnTopo.on('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    initChatbot() {
        window.chatbot = new ChatbotSystem();
    }
    
    initMobileMenu() {
        const mobileToggle = $('#mobileMenuToggle');
        const menu = $('#menu');
        
        mobileToggle.on('click', () => {
            menu.toggleClass('active');
            const icon = mobileToggle.find('i');
            if (menu.hasClass('active')) {
                icon.removeClass('fa-bars').addClass('fa-times');
            } else {
                icon.removeClass('fa-times').addClass('fa-bars');
            }
        });
        
        $('.menu-link').on('click', () => {
            if (window.innerWidth <= 992) {
                menu.removeClass('active');
                const icon = mobileToggle.find('i');
                icon.removeClass('fa-times').addClass('fa-bars');
            }
        });
    }
}

// ========== CHATBOT SYSTEM CORRIGIDO ==========
class ChatbotSystem {
    constructor() {
        this.messages = [];
        this.conversationStep = 0;
        this.userData = {};
        this.initialize();
    }
    
    initialize() {
        this.setupEventListeners();
        this.loadMessages();
    }
    
    setupEventListeners() {
        const chatbotToggle = $('#chatbotAba');
        const chatbotWindow = $('#chatbotWindow');
        const sendButton = $('#chatbotSend');
        const inputField = $('#chatbotInput');
        
        chatbotToggle.on('click', () => {
            chatbotWindow.toggleClass('active');
            if (chatbotWindow.hasClass('active')) {
                this.showInitialMenu();
                setTimeout(() => inputField.focus(), 100);
            }
        });
        
        sendButton.on('click', () => this.sendMessage());
        inputField.on('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        $(document).on('click', (e) => {
            if (!chatbotWindow[0].contains(e.target) && 
                !chatbotToggle[0].contains(e.target) && 
                chatbotWindow.hasClass('active')) {
                chatbotWindow.removeClass('active');
            }
        });
    }
    
    sendMessage() {
        const inputField = $('#chatbotInput');
        const message = inputField.val().trim();
        if (!message) return;
        
        this.addMessage(message, 'user');
        inputField.val('');
        
        setTimeout(() => {
            this.processUserInput(message.toLowerCase());
        }, 500);
    }
    
    addMessage(text, type) {
        const messagesContainer = $('#chatbotMessages');
        const messageDiv = $(`<div class="message ${type}">${text}</div>`);
        messagesContainer.append(messageDiv);
        messagesContainer.scrollTop(messagesContainer[0].scrollHeight);
        this.messages.push({ text, type, timestamp: new Date() });
    }
    
    addBotMessage(text) {
        this.addMessage(text, 'bot');
    }
    
    showTypingIndicator() {
        const messagesContainer = $('#chatbotMessages');
        const typingDiv = $(`
            <div class="typing-indicator" id="typingIndicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `);
        messagesContainer.append(typingDiv);
        messagesContainer.scrollTop(messagesContainer[0].scrollHeight);
    }
    
    removeTypingIndicator() {
        $('#typingIndicator').remove();
    }
    
    showInitialMenu() {
        const messagesContainer = $('#chatbotMessages');
        if (this.messages.length <= 2) {
            messagesContainer.empty();
            this.messages = [];
        }
        
        setTimeout(() => {
            this.addBotMessage(`
                👋 <strong>Olá! Sou o assistente do Santana Tattoo Studio.</strong><br><br>
                Como posso te ajudar hoje?<br><br>
                <strong>Escolha uma opção:</strong><br><br>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <button class="chatbot-btn" onclick="window.chatbot.selectOption(1)">
                        🎨 Ver Catálogo
                    </button>
                    <button class="chatbot-btn" onclick="window.chatbot.selectOption(2)">
                        📅 Agendamento
                    </button>
                    <button class="chatbot-btn" onclick="window.chatbot.selectOption(3)">
                        📍 Localização
                    </button>
                    <button class="chatbot-btn" onclick="window.chatbot.selectOption(4)">
                        👨‍🎨 Falar com Dácio
                    </button>
                </div>
                <br>
                <small><em>Clique em uma opção acima ou digite sua pergunta.</em></small>
            `);
        }, 300);
    }
    
    selectOption(option) {
        const messagesContainer = $('#chatbotMessages');
        messagesContainer.find('.chatbot-btn').hide();
        
        switch(option) {
            case 1:
                this.showCatalogMenu();
                break;
            case 2:
                this.showAppointmentMenu();
                break;
            case 3:
                this.showPriceInfo();
                break;
            case 4:
                this.showContactInfo();
                break;
        }
    }
    
    showCatalogMenu() {
        this.showTypingIndicator();
        setTimeout(() => {
            this.removeTypingIndicator();
            this.addBotMessage(`
                🎨 <strong>Catálogo de Tatuagens</strong><br><br>
                Escolha um estilo para ver exemplos:<br><br>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <button class="chatbot-btn" onclick="window.chatbot.showStyleExamples('realismo')">
                        🎭 Realismo
                    </button>
                    <button class="chatbot-btn" onclick="window.chatbot.showStyleExamples('tradicional')">
                        ⚓ Tradicional
                    </button>
                    <button class="chatbot-btn" onclick="window.chatbot.showStyleExamples('geometrico')">
                        🔷 Geométrico
                    </button>
                    <button class="chatbot-btn" onclick="window.chatbot.showStyleExamples('lettering')">
                        ✍️ Lettering
                    </button>
                </div>
                <br>
                <button class="chatbot-btn" onclick="window.chatbot.selectOption(2)" style="width: 100%;">
                    📅 Quero Agendar uma Tatuagem
                </button>
            `);
        }, 500);
    }
    
    showStyleExamples(style) {
        this.showTypingIndicator();
        setTimeout(() => {
            this.removeTypingIndicator();
            
            let styleName = '';
            let description = '';
            
            switch(style) {
                case 'realismo':
                    styleName = 'Realismo';
                    description = dados.descricoesCategorias.realismo;
                    break;
                case 'tradicional':
                    styleName = 'Tradicional';
                    description = dados.descricoesCategorias.tradicional;
                    break;
                case 'geometrico':
                    styleName = 'Geométrico';
                    description = dados.descricoesCategorias.geometrico;
                    break;
                case 'lettering':
                    styleName = 'Lettering';
                    description = dados.descricoesCategorias.lettering;
                    break;
            }
            
            const imagens = dados.imagensTatuagens[style] || [];
            const exemplosButtons = imagens.map((img, idx) => `
                <button class="chatbot-btn" onclick="window.chatbot.showStyleGallery('${style}', ${idx})">
                    ${img.titulo}
                </button>
            `).join('');
            
            const emoji = style === 'realismo' ? '🎭' :
                          style === 'tradicional' ? '⚓' :
                          style === 'geometrico' ? '🔷' : '✍️';
            
            this.addBotMessage(`
                ${emoji} <strong>${styleName}</strong><br><br>
                ${description}<br><br>
                <strong>Exemplos (clique para ver imagens):</strong><br><br>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">${exemplosButtons}</div>
                <br>
                <button class="chatbot-btn" onclick="window.chatbot.selectOption(2)">
                    📅 Agendar ${styleName}
                </button>
                <button class="chatbot-btn" onclick="window.chatbot.selectOption(3)">
                    📍 Ver Localização
                </button>
                <button class="chatbot-btn" onclick="window.chatbot.showCatalogMenu()">
                    ↩️ Voltar ao Catálogo
                </button>
            `);
        }, 500);
    }
    
    showStyleGallery(style, index) {
        this.showTypingIndicator();
        setTimeout(() => {
            this.removeTypingIndicator();
            
            const imagens = dados.imagensTatuagens[style] || [];
            if (!imagens.length) {
                this.addBotMessage('Desculpe, não encontramos imagens para este estilo.');
                return;
            }
            
            if (typeof index === 'number') {
                this.openImageInChat(style, index);
                return;
            }
            
            const thumbs = imagens.map((img, i) => `
                <div style="text-align:center;">
                    <img loading="lazy" src="${img.url}" alt="${img.titulo}" style="width:100%; height:auto; border-radius:6px; cursor:pointer;" onclick="window.chatbot.showStyleGallery('${style}', ${i})">
                    <div style="font-size:0.9rem; color:var(--ouro); margin-top:6px;">${img.titulo}</div>
                </div>
            `).join('');
            
            this.addBotMessage(`
                <strong>Imagens - ${style.charAt(0).toUpperCase() + style.slice(1)}</strong><br><br>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">${thumbs}</div>
                <br>
                <button class="chatbot-btn" onclick="window.chatbot.showCatalogMenu()">↩️ Voltar ao Catálogo</button>
            `);
        }, 300);
    }
    
    openImageInChat(style, index) {
        const imagens = dados.imagensTatuagens[style] || [];
        if (!imagens.length) return;
        
        index = Math.max(0, Math.min(index || 0, imagens.length - 1));
        
        $('.image-modal').remove();
        $(document).off('keydown.chatImage');
        
        const buildModal = (idx) => {
            const img = imagens[idx];
            return $(`
                <div class="image-modal" role="dialog" aria-modal="true">
                    <div class="image-modal-close" aria-label="Fechar">&times;</div>
                    <div class="image-modal-nav image-modal-prev" aria-label="Anterior">&#10094;</div>
                    <div class="image-modal-nav image-modal-next" aria-label="Próxima">&#10095;</div>
                    <div class="image-modal-content">
                        <img src="${img.url}" alt="${img.titulo}" loading="lazy">
                        <div class="image-modal-meta">
                            <h4 style="margin:6px 0 4px;">${img.titulo}</h4>
                            <p style="color:var(--cinza); font-size:0.95rem; margin:0 0 8px;">${img.descricao || ''}</p>
                            <a href="${img.url}" target="_blank" style="display:inline-block; background:#333; color:#fff; padding:8px 12px; border-radius:6px; text-decoration:none;">Abrir em nova aba</a>
                        </div>
                    </div>
                </div>
            `);
        };
        
        let currentIndex = index;
        let modal = buildModal(currentIndex);
        
        const navigate = (delta) => {
            currentIndex = (currentIndex + delta + imagens.length) % imagens.length;
            const newImg = imagens[currentIndex];
            modal.find('img').attr('src', newImg.url).attr('alt', newImg.titulo);
            modal.find('.image-modal-meta h4').text(newImg.titulo);
            modal.find('.image-modal-meta p').text(newImg.descricao || '');
            modal.find('.image-modal-meta a').attr('href', newImg.url);
        };
        
        modal.on('click', (e) => {
            const $t = $(e.target);
            if ($t.hasClass('image-modal') || $t.hasClass('image-modal-close')) {
                modal.remove();
                $(document).off('keydown.chatImage');
            } else if ($t.hasClass('image-modal-prev')) {
                navigate(-1);
            } else if ($t.hasClass('image-modal-next')) {
                navigate(1);
            }
        });
        
        modal.find('.image-modal-prev').on('click', () => navigate(-1));
        modal.find('.image-modal-next').on('click', () => navigate(1));
        
        $(document).on('keydown.chatImage', (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                $(document).off('keydown.chatImage');
            } else if (e.key === 'ArrowLeft') {
                navigate(-1);
            } else if (e.key === 'ArrowRight') {
                navigate(1);
            }
        });
        
        $('body').append(modal);
    }
    
    showAppointmentMenu() {
        this.showTypingIndicator();
        setTimeout(() => {
            this.removeTypingIndicator();
            this.addBotMessage(`
                📅 <strong>Agendamento</strong><br><br>
                Para agendar sua tatuagem:<br><br>
                1️⃣ Escolha o estilo e tamanho<br>
                2️⃣ Envie referências (fotos/ideias)<br>
                3️⃣ Marque a data e horário<br>
                4️⃣ Confirme com 50% de sinal<br><br>
                
                <strong>📞 Fale diretamente com o Dácio:</strong><br>
                <a href="https://wa.me/5538998264503?text=Olá! Gostaria de agendar uma tatuagem." 
                   target="_blank" 
                   style="display: inline-block; background: #25D366; color: white; padding: 10px 20px; border-radius: 5px; text-decoration: none; margin: 10px 0;">
                    📱 Agendar pelo WhatsApp
                </a><br><br>
                
                <button class="chatbot-btn" onclick="window.chatbot.showCatalogMenu()">
                    🎨 Ver Catálogo Primeiro
                </button>
                <button class="chatbot-btn" onclick="window.chatbot.selectOption(3)">
                    📍 Ver Localização
                </button>
            `);
        }, 500);
    }
    
    showPriceInfo() {
        this.showTypingIndicator();
        setTimeout(() => {
            this.removeTypingIndicator();
            this.addBotMessage(`
                📍 <strong>Localização - Santana Tattoo Studio</strong><br><br>
                Rua Cariacica, 35 - Diamantina/MG<br>
                <strong>Horário de Atendimento:</strong><br>
                Seg-Sex: 10h às 19h<br>
                Sábado: 10h às 14h<br><br>
                <strong>Contato:</strong><br>
                WhatsApp: <a href="https://wa.me/5538998264503" target="_blank">(38) 99826-4503</a><br>
                Instagram: <a href="https://www.instagram.com/santana_tatt0/" target="_blank">@santana_tatt0</a><br>
                E-mail: contato@santanatattoo.com<br><br>
                <a href="https://www.google.com/maps/search/?api=1&query=Rua+Cariacica+35+Diamantina+MG" target="_blank" style="display:inline-block; background:#333; color:#fff; padding:8px 12px; border-radius:6px; text-decoration:none;">Ver no Google Maps</a>
                <br><br>
                <button class="chatbot-btn" onclick="window.chatbot.showCatalogMenu()">
                    🎨 Ver Catálogo
                </button>
                <button class="chatbot-btn" onclick="window.chatbot.showInitialMenu()">
                    ↩️ Voltar ao Menu
                </button>
            `);
        }, 500);
    }
    
    showContactInfo() {
        this.showTypingIndicator();
        setTimeout(() => {
            this.removeTypingIndicator();
            this.addBotMessage(`
                👨‍🎨 <strong>Falar com o Dácio</strong><br><br>
                <strong>WhatsApp:</strong> (38) 99826-4503<br>
                <strong>Instagram:</strong> @santana_tatt0<br>
                <strong>E-mail:</strong> contato@santanatattoo.com<br><br>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <a href="https://wa.me/5538998264503" 
                       target="_blank"
                       style="background: #25D366; color: white; padding: 10px; border-radius: 5px; text-decoration: none; text-align: center;">
                        📱 WhatsApp
                    </a>
                    <a href="https://www.instagram.com/santana_tatt0/" 
                       target="_blank"
                       style="background: linear-gradient(45deg, #405DE6, #5851DB, #833AB4, #C13584, #E1306C, #FD1D1D); color: white; padding: 10px; border-radius: 5px; text-decoration: none; text-align: center;">
                        📸 Instagram
                    </a>
                </div><br>
                
                <strong>Horário de Atendimento:</strong><br>
                Segunda a Sexta: 10h às 19h<br>
                Sábado: 10h às 14h<br><br>
                
                <button class="chatbot-btn" onclick="window.chatbot.selectOption(2)">
                    📅 Quero Agendar
                </button>
            `);
        }, 500);
    }
    
    processUserInput(input) {
        this.showTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            
            const keywordMap = {
                'catalogo': 1, 'catálogo': 1, 'portfolio': 1, 'fotos': 1, 'imagens': 1,
                'agendar': 2, 'agendamento': 2, 'marcar': 2,
                'local': 3, 'endereço': 3, 'onde': 3, 'mapa': 3,
                'falar': 4, 'contato': 4, 'dácio': 4, 'whatsapp': 4
            };
            
            if (/^[1-4]$/.test(input.trim())) {
                this.selectOption(parseInt(input.trim()));
                return;
            }
            
            let matchedOption = null;
            for (const [keyword, option] of Object.entries(keywordMap)) {
                if (input.includes(keyword)) {
                    matchedOption = option;
                    break;
                }
            }
            
            if (matchedOption) {
                this.selectOption(matchedOption);
            } else {
                this.addBotMessage(`
                    🤔 <strong>Desculpe, não entendi completamente.</strong><br><br>
                    Escolha uma das opções abaixo:<br><br>
                    <button class="chatbot-btn" onclick="window.chatbot.selectOption(1)">🎨 Catálogo</button>
                    <button class="chatbot-btn" onclick="window.chatbot.selectOption(2)">📅 Agendamento</button>
                    <button class="chatbot-btn" onclick="window.chatbot.selectOption(3)">📍 Localização</button>
                    <button class="chatbot-btn" onclick="window.chatbot.selectOption(4)">👨‍🎨 Contato</button>
                    <br><br><small>Ou digite sua pergunta de forma mais específica.</small>
                `);
            }
        }, 800);
    }
    
    loadMessages() {
        const savedMessages = localStorage.getItem('chatbotMessages');
        if (savedMessages) {
            this.messages = JSON.parse(savedMessages);
        }
    }
}

// ========== INICIALIZAÇÃO ==========
$(document).ready(function() {
    new SantanaTattooApp();
});