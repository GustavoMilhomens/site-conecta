//* ============== configuração ==============
// window.supabase vem do script do CDN carregado no HTML (antes deste arquivo)
const SUPABASE_URL = 'https://rbxjmsyszaqnnkvimygo.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_P-UiQG2ksTb2BedHheq5aQ_lNBMxCEK';
const PAGINA_APOS_LOGIN = 'contatos.html'; // troque para a página da agenda quando existir

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Atalho para pegar elemento por id
const $ = (id) => document.getElementById(id);

//* ============== linguagem ==============
document.documentElement.lang = 'pt-BR';

//* ============== adicionar elementos ==============
function add_element() {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'assets/css/style.css';
    document.head.append(css);

    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.href = 'assets/imgs/logo/logo.svg';
    document.head.append(icon);

    // const supa_bibliotec = document.createElement("script");
    // supa_bibliotec.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
    // document.head.append(supa_bibliotec);

}

//* ============== tema ==============
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
}

const theme_button = $('theme-button');
if (theme_button) {
    theme_button.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const theme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
    });
}

//* ============== menu hambúrguer ==============
const btn_hamburg_open = $('btn-hamburg-open');
const btn_hamburg_close = $('btn-hamburg-close');
const main_nav = document.querySelector('.main-nav');
const menu_overlay = $('menu-overlay');

function abrir_menu() {
    main_nav.classList.add('ativo');
    menu_overlay.classList.add('ativo');
}

function fechar_menu() {
    main_nav.classList.remove('ativo');
    menu_overlay.classList.remove('ativo');
}

if (btn_hamburg_open && btn_hamburg_close && main_nav && menu_overlay) {
    btn_hamburg_open.addEventListener('click', abrir_menu);
    btn_hamburg_close.addEventListener('click', fechar_menu);
    menu_overlay.addEventListener('click', fechar_menu);

    main_nav.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', fechar_menu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') fechar_menu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) fechar_menu();
    });
}

//* ============== modal de login/cadastro ==============
const authDialog = $('modal-auth');

if (authDialog) {
    document.addEventListener('click', async (event) => {
        const link = event.target.closest('a[data-modal]');
        if (!link) return;

        event.preventDefault();

        try {
            const response = await fetch(link.href);
            if (!response.ok) throw new Error('Não foi possível carregar a página.');

            const html = await response.text();
            const page = new DOMParser().parseFromString(html, 'text/html');
            const authCard = page.querySelector('.auth-card');
            if (!authCard) throw new Error('Formulário não encontrado.');

            authDialog.replaceChildren();

            const card = authCard.cloneNode(true);

            const closeButton = document.createElement('button');
            closeButton.type = 'button';
            closeButton.className = 'modal-close';
            closeButton.setAttribute('aria-label', 'Fechar');
            closeButton.textContent = '×';
            card.prepend(closeButton);

            authDialog.append(card);
            authDialog.showModal();
        } catch (error) {
            window.location.href = link.href;
        }
    });

    authDialog.addEventListener('click', (event) => {
        if (event.target.closest('.modal-close')) authDialog.close();
        if (event.target === authDialog) authDialog.close();
    });
}

//* ============== autenticação ==============
async function signUp(email, password, fullName) {
    const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
    });
    if (error) throw error;
    return data;
}

async function signIn(email, password) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
}

async function signOut() {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
}

async function getCurrentUser() {
    const { data: { user }, error } = await supabaseClient.auth.getUser();
    if (error) throw error;
    return user;
}

// Trata o envio do formulário de login
async function tratarLogin(form) {
    const email = form.querySelector('input[name="email"]').value.trim();
    const senha = form.querySelector('input[name="senha"]').value;
    const botao = form.querySelector('button[type="submit"]');

    botao.disabled = true;
    try {
        await signIn(email, senha);
        window.location.href = PAGINA_APOS_LOGIN;
    } catch (error) {
        alert('Erro ao entrar: ' + error.message);
    } finally {
        botao.disabled = false;
    }
}

// Trata o envio do formulário de cadastro
async function tratarCadastro(form) {
    const nome = form.querySelector('input[name="nome"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const senha = form.querySelector('input[name="senha"]').value;
    const confirmar = form.querySelector('input[name="confirmar_senha"]').value;
    const botao = form.querySelector('button[type="submit"]');

    if (senha !== confirmar) {
        alert('As senhas não coincidem.');
        return;
    }

    botao.disabled = true;
    try {
        const data = await signUp(email, senha, nome);

        if (data.session) {
            // confirmação de e-mail desativada: já entra direto
            window.location.href = PAGINA_APOS_LOGIN;
        } else {
            alert('Conta criada! Confirme seu e-mail antes de entrar.');
        }
    } catch (error) {
        alert('Erro ao criar conta: ' + error.message);
    } finally {
        botao.disabled = false;
    }
}

// Delegação: funciona mesmo quando o formulário foi copiado para o modal
document.addEventListener('submit', (event) => {
    const form = event.target;

    if (form.id === 'form-login') {
        event.preventDefault();
        tratarLogin(form);
    } else if (form.id === 'form-cadastro') {
        event.preventDefault();
        tratarCadastro(form);
    } else if (form.id === 'addForm') {
        addContato(event);
    }
});

//* ============== contatos ==============

// Evita que texto digitado pelo usuário seja interpretado como HTML
function escapeHtml(texto) {
    const div = document.createElement('div');
    div.textContent = texto ?? '';
    return div.innerHTML;
}

async function loadContatos() {
    const listEl = $('itensList');
    if (!listEl) return;

    listEl.innerHTML = '<li>Carregando...</li>';

    const { data, error } = await supabaseClient
        .from('contatos')
        .select('*')
        .order('criado_em', { ascending: false });

    if (error) {
        listEl.innerHTML = '<li>Erro ao carregar contatos</li>';
        console.error(error);
        return;
    }

    if (data.length === 0) {
        listEl.innerHTML = '<li>Nenhum contato cadastrado</li>';
        return;
    }

    listEl.innerHTML = data.map((contato) => `
        <li>
            <span>
                <strong>${escapeHtml(contato.nome)}</strong>
                ${contato.email ? ' - ' + escapeHtml(contato.email) : ''}
                ${contato.telefone ? ' - ' + escapeHtml(contato.telefone) : ''}
            </span>
            <button onclick="deleteContato('${contato.id}')" style="width: auto; background: #ff6b6b; margin: 0; padding: 5px 10px;">X</button>
        </li>
    `).join('');
}

async function addContato(e) {
    e.preventDefault();

    const user = await getCurrentUser();
    if (!user) {
        alert('Faça login antes de adicionar contatos.');
        return;
    }

    const novoContato = {
        usuario_id: user.id,
        nome: $('nome').value.trim(),
        email: $('email').value.trim(),
        telefone: $('telefone').value.trim(),
        observacoes: $('observacoes').value.trim(),
    };

    const { error } = await supabaseClient.from('contatos').insert([novoContato]);

    if (error) {
        alert('Erro: ' + error.message);
    } else {
        $('addForm').reset();
        loadContatos();
    }
}

// Global, para o onclick do botão no HTML conseguir acessar
async function deleteContato(id) {
    if (!confirm('Deletar contato?')) return;

    const { error } = await supabaseClient.from('contatos').delete().eq('id', id);

    if (error) alert(error.message);
    else loadContatos();
}

const btnCarregar = $('btnCarregar');
if (btnCarregar) btnCarregar.addEventListener('click', loadContatos);

//* ============== rodapé ==============
const anoEl = $('ano');
if (anoEl) anoEl.textContent = new Date().getFullYear();

//* ============== boas-vindas ==============
async function mostrarBoasVindas() {
    const el = $('boas-vindas');
    if (!el) return; // só funciona nas páginas que têm o elemento

    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session) {
        el.textContent = '';
        return;
    }

    const user = session.user;

    // Procura o nome na tabela profiles e, se não achar, usa o nome do cadastro
    const { data: profile } = await supabaseClient
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .maybeSingle();

    const nomeCompleto = profile?.full_name || user.user_metadata?.full_name || user.email;
    const primeiroNome = nomeCompleto.split(' ')[0];

    // textContent evita que o nome seja interpretado como HTML
    el.textContent = `Bem-vindo, ${primeiroNome}!`;
}

mostrarBoasVindas();

// Atualiza a mensagem quando o usuário entra ou sai sem recarregar a página
supabaseClient.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
        mostrarBoasVindas();
    }
});

//* ============== ativar funções ==============
add_element();
