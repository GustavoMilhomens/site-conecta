# Connecta

Site de organização pessoal que centraliza **agenda, contatos, tarefas e grupos** em um só lugar.

> **Seu tempo é valioso. Connecta cuida da agenda.**

**Acesse o site:** https://gustavomilhomens.github.io/site-conecta/

Projeto desenvolvido na disciplina de **Desenvolvimento Web** do IFTO, Campus Formoso do Araguaia. A interface foi criada em grupo na disciplina de Interface de Usuário, no Figma, e a implementação é individual.

---

## Funcionalidades

- [x] Landing page com apresentação do produto
- [x] Telas de login e cadastro (com opção de login via Apple)
- [ ] Agenda com visualização e gerenciamento de compromissos
- [ ] Tarefas (lista de afazeres)
- [ ] Contatos (lista telefônica centralizada)
- [ ] Grupos de contatos e compromissos
- [ ] Configurações da conta
- [ ] Modo escuro (opcional)

---

## Páginas

| Página | Arquivo | Descrição | Sidebar |
|---|---|---|:---:|
| Início | `index.html` | Landing page. O botão "Entrar" leva ao login | Não |
| Login | `login.html` | Acesso do usuário | Não |
| Cadastro | `cadastro.html` | Criação de conta, em fluxo de formulário | Não |
| Agenda | `agenda.html` | Compromissos | Sim |
| Tarefas | `tarefas.html` | Lista de afazeres | Sim |
| Contatos | `contatos.html` | Lista de contatos | Sim |
| Grupos | `grupos.html` | Grupos de contatos | Sim |
| Configurações | `configuracoes.html` | Preferências da conta | Sim |

---

## Ferramentas utilizadas

### Linguagens e tecnologias do site

| Ferramenta | Uso no projeto |
|---|---|
| **HTML5** | Estrutura das páginas |
| **CSS3** | Estilização em um único arquivo (`style.css`), com variáveis e media queries |
| **JavaScript** | Tema claro/escuro, menu hambúrguer, sidebar gerada dinamicamente e interatividade (`script.js`) |

### Bibliotecas e recursos externos

| Recurso | Uso no projeto |
|---|---|
| **Font Awesome** | Ícones de redes sociais e de login |
| **Google Fonts** | Tipografia (Montserrat, DM Serif Display, Inter, Plus Jakarta Sans) |

### Design e publicação

| Ferramenta | Uso no projeto |
|---|---|
| **Figma** | Protótipo da interface (etapa anterior, em grupo) |
| **Git e GitHub** | Versionamento e armazenamento do código |
| **GitHub Pages** | Publicação do site online |
| **VS Code** | Editor de código |
| **Live Server** | Servidor local para visualizar as alterações em tempo real |

---

## Estrutura do projeto

```text
connecta/
├── index.html
├── login.html
├── cadastro.html
├── agenda.html
├── tarefas.html
├── contatos.html
├── grupos.html
├── configuracoes.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css          # Estilos do site inteiro, organizados por seções
    ├── js/
    │   └── script.js          # Scripts do site inteiro (tema, menu, sidebar)
    └── imgs/
        ├── icons/             # Ícones pequenos e reutilizados (sidebar, botões)
        ├── logo/              # Identidade visual
        │   ├── logo.svg
        │   └── logo_slogan.svg
        └── banners/           # Imagens grandes de destaque
            └── hero_section_background.png
```

### Organização das imagens

| Pasta | Quando usar | Características |
|---|---|---|
| `icons/` | Ícones usados em várias telas (menu, botões, status) | Geralmente `.svg`, tamanho pequeno |
| `logo/` | Marca do projeto | Poucos arquivos, usados no header, rodapé e login |
| `banners/` | Imagens de destaque e fundos de tela | Usadas em 1 ou 2 telas, arquivos maiores |

Os 5 ícones da sidebar ficam em `icons/` e são referenciados pelo JavaScript, e não copiados em cada página.

---

## Identidade visual

### Cores: Landing page

| Cor | Nome | Uso |
|---|---|---|
| `#00A793` | Verde-água Connecta | Botão Criar Conta, destaques do título e pill "Gestão de contatos inteligente" |
| `#273747` | Azul-marinho do logo | Ícone da agenda e texto "connecta" |
| `#000000` | Preto | Texto principal do título |
| `#424242` | Grafite | Botão "Começar agora" |
| `#FFFFFF` | Branco | Barra de navegação e fundo dos cards |
| `#F6F7F2` | Fundo claro | Fundo da seção principal (hero) |

### Cores: Aplicativo

| Cor | Nome | Uso |
|---|---|---|
| `#0059BB` | Azul Connecta | Botões Editar e Criar lista de transmissão |
| `#0A6E00` | Verde Ação | Botões Criar Contato e Ver contato |
| `#F0F3FA` | Fundo do app | Fundo das páginas internas |
| `#E5E5E5` | Barra superior | Header com busca, sino e menu |
| `#F8F9FA` | Fundo da sidebar | Background do menu lateral |
| `#EAEAEA` | Item de menu | Fundo dos itens da sidebar |
| `#D9D9D9` | Rodapé | Texto "Desenvolvido pela Connecta" |
| `#FFFFFF` | Card | Cards de contato, agenda, grupos e tarefas |

### Cores: Estados e textos

| Cor | Nome | Uso |
|---|---|---|
| `#65FE4B` | Ativo (badge) | Selo "Ativo" nos cards |
| `#009D22` | Status do usuário | Selo "Status: Ativo" ao lado da foto |
| `#BA1A1A` | Erro / Excluir | Ícone da lixeira |
| `#FF4545` | Sair | Ação de logout na sidebar |
| `#191C1E` | Texto principal | Nomes, títulos e textos dos cards |
| `#414754` | Texto secundário | Telefone, e-mail e descrições |
| `#898989` | Texto de apoio | Textos neutros, como "Entrar" no header |
| `#0059FF` | Cargo / link | Campo "Cargo" nos cards |
| `#A0A0A1` | Texto apagado | Campo "Empresa" nos cards |
| `#C1C6D7` | Borda | Contorno de cards e divisores |
| `#9E3D00` | Prioridade média | Tarefas (a confirmar) |

### Tema escuro (opcional)

O protótipo não tem versão escura oficial. Esta é uma proposta que mantém a identidade visual:

| Variável | Valor | Uso |
|---|---|---|
| Primária | `#00C9B0` | Botões de destaque e links |
| Texto | `#F5F5F5` | Textos e títulos |
| CTA | `#00A793` | Botão "Começar agora" |
| Fundo | `#121212` | Background das páginas |
| Sidebar | `#1A1A1A` | Menu lateral |
| Item de menu | `#2A2A2A` | Itens da sidebar |
| Borda | `#3A3A3A` | Bordas de inputs e botões |
| Perigo | `#FF6B6B` | Sair e exclusão |

### Fontes

| Fonte | Peso | Uso |
|---|---|---|
| **DM Serif Display** | Regular | Título principal (H1) da landing |
| **Montserrat** | Medium / SemiBold | Landing, botões, Login e Cadastro |
| **Inter** | Black / Regular | App: títulos das páginas, nome do usuário e rodapé |
| **Plus Jakarta Sans** | Medium / Bold | App: nomes, telefone, e-mail e texto dos botões |

> As fontes foram identificadas visualmente, pois o texto do Figma está em curvas. O logotipo "connecta" é um wordmark customizado.

---

## Estrutura do código

### Sidebar gerada via JavaScript

As páginas com sidebar não repetem o HTML do menu. O `script.js` monta a sidebar a partir de um único template:

```js
function renderSidebar(activePage) {
  const items = [
    { label: "Contatos", icon: "assets/imgs/icons/contatos.svg", href: "contatos.html" },
    { label: "Agenda", icon: "assets/imgs/icons/agenda.svg", href: "agenda.html" },
    { label: "Tarefas", icon: "assets/imgs/icons/tarefas.svg", href: "tarefas.html" },
    { label: "Grupos", icon: "assets/imgs/icons/grupos.svg", href: "grupos.html" },
    { label: "Configurações", icon: "assets/imgs/icons/config.svg", href: "configuracoes.html" },
  ];
  // Monta o HTML e insere em #sidebar, marcando activePage como ativo
}
```

Assim, uma alteração no menu é feita em um único lugar.

### CSS organizado por seções

```css
/* ===== RESET / BASE ===== */
/* ===== HEADER ===== */
/* ===== SIDEBAR ===== */
/* ===== LOGIN / CADASTRO ===== */
/* ===== AGENDA ===== */
/* ===== TAREFAS ===== */
/* ===== CONTATOS ===== */
/* ===== GRUPOS ===== */
/* ===== CONFIGURAÇÕES ===== */
```

---

## Como executar

### Versão online

Acesse https://gustavomilhomens.github.io/site-conecta/

### Versão local

Por ser um projeto **estático** (HTML, CSS e JavaScript puros), não há build nem dependências para instalar.

1. Clone o repositório:
   ```bash
   git clone https://github.com/GustavoMilhomens/site-conecta.git
   ```
2. Abra a pasta no VS Code ou no editor de sua preferência.
3. Use a extensão **Live Server** e abra o `index.html`.

---

## Status do desenvolvimento

- [x] Estrutura HTML das páginas
- [x] Landing page
- [x] Publicação no GitHub Pages
- [ ] Login e cadastro funcionais
- [ ] Agenda funcional
- [ ] Tarefas funcionais
- [ ] Contatos funcionais
- [ ] Grupos funcionais
- [ ] Configurações
- [ ] Sidebar reutilizável via JS
- [ ] Modo escuro
- [ ] Responsividade (mobile, tablet e desktop)
- [ ] Revisão final e testes

---

## Referência de design

Protótipo original no Figma: *Projeto Connecta* (criado em grupo na disciplina de Interface de Usuário).

---

## Contexto acadêmico

Projeto individual desenvolvido para a disciplina de **Desenvolvimento Web**, do curso Técnico em Informática Integrado ao Ensino Médio, no IFTO, Campus Formoso do Araguaia.

## Licença

Uso educacional.
