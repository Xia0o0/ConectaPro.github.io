# ConectaPro

**ConectaPro** é uma plataforma web desenvolvida como parte da disciplina de Programação Web Front-End da UTFPR. 

O principal objetivo do projeto é alinhar-se ao **ODS 4 (Educação de Qualidade)**, conectando mentores voluntários e aprendizes da comunidade para promover uma educação mais inclusiva, equitativa e colaborativa.

O repositório compreende a entrega das etapas de **Projeto 1 (HTML e CSS)** e **Projeto 2 (Integração com JavaScript Nativo)**.

## 🚀 Estrutura do Projeto

O projeto é construído inteiramente com tecnologias nativas (HTML5 Semântico, CSS3 e JavaScript Vanilla), sem a utilização de frameworks ou bibliotecas externas (conforme exigências acadêmicas).

- `index.html`: Página principal contendo as informações do projeto, como funciona, os benefícios para mentores/aprendizes e a listagem de mentores em destaque.
- `pages/`: Pasta que organiza as páginas internas para melhor estruturação do código.
  - `pages/adm.html`: Página administrativa para gerenciamento de usuários.
  - `pages/login.html`: Página contendo formulário de login de usuários.
  - `pages/cadastro.html`: Página contendo formulário para cadastro de novos usuários.
- `css/`:
  - `css/style.css`: Estilização geral do projeto (página principal e de administração), incluindo responsividade.
  - `css/login.css`: Estilização das páginas de login e cadastro.
- `js/`:
  - `js/script.js`: Arquivo contendo toda a lógica JavaScript da área de administração (cadastro, exclusão, pesquisa e persistência em Local Storage).

## ⚙️ Funcionalidades do Projeto 2 (JavaScript)

Na área administrativa (`pages/adm.html`), a lógica implementada em JavaScript nativo permite:
- **Cadastro de Usuários**: Envio de "Nome do Usuário" e "E-mail". Os dados são salvos no `Local Storage` sob a chave `conectapro_usuarios` como um array de objetos JSON, registrando também a data atual do envio formatada em PT-BR.
- **Renderização Dinâmica**: Lista os usuários cadastrados em tempo real em uma lista não ordenada (`<ul>`) contendo as informações: "Data de Envio - Nome - E-mail".
- **Limpeza de Campos**: Botão para redefinir rapidamente os campos de entrada do formulário.
- **Exclusão Individual**: Cada linha possui um botão de "Excluir" que solicita confirmação (`confirm()`) e, se aceito, remove o item do DOM e do `Local Storage`.
- **Exclusão em Massa**: Botão para apagar todos os usuários de uma única vez, também sob confirmação do usuário.
- **Pesquisa Dinâmica**: Filtro dinâmico na lista (por meio do evento de digitação ou clicando no botão) que exibe apenas os usuários cujos nomes ou e-mails correspondam ao termo digitado.

## 👥 Integrantes da Equipe

- **Thiago** - Desenvolvedor Front-End ([Currículo](https://xia0o0.github.io/curriculo/))
- **Henrique** - Desenvolvedor Front-End ([Currículo](https://henriquemarcsfhy.github.io/meu-curriculo/))

## 🌐 Tecnologias Utilizadas
- HTML5 Semântico
- CSS3 (Flexbox, CSS Grid & Media Queries)
- JavaScript Nativo (Vanilla JS, DOM API & Web Storage / Local Storage)

---
*Projeto acadêmico desenvolvido para a disciplina de Programação Web Front-End.*
