document.addEventListener('DOMContentLoaded', () => {
    const formCadastro = document.getElementById('form-cadastro');
    const inputNome = document.getElementById('nome');
    const inputEmail = document.getElementById('email');
    const btnLimpar = document.getElementById('btn-limpar');
    const inputPesquisa = document.getElementById('campo-pesquisa');
    const btnPesquisar = document.getElementById('btn-pesquisar');
    const listaUsuarios = document.getElementById('lista-usuarios');
    const btnExcluirTudo = document.getElementById('btn-excluir-tudo');

    const STORAGE_KEY = 'conectapro_usuarios';

    function getUsuarios() {
        const usuariosStr = localStorage.getItem(STORAGE_KEY);
        if (usuariosStr) {
            try {
                return JSON.parse(usuariosStr);
            } catch (e) {
                console.error('Erro ao parsear dados do Local Storage', e);
                return [];
            }
        }
        return [];
    }

    function salvarUsuarios(usuarios) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarios));
    }

    function renderizarLista(usuarios = getUsuarios()) {
        listaUsuarios.innerHTML = '';

        if (usuarios.length === 0) {
            const liVazio = document.createElement('li');
            liVazio.textContent = 'Nenhum usuário encontrado.';
            liVazio.style.justifyContent = 'center';
            liVazio.style.color = '#6c757d';
            listaUsuarios.appendChild(liVazio);
            return;
        }

        usuarios.forEach((usuario) => {
            const li = document.createElement('li');
            
            const infoSpan = document.createElement('span');
            infoSpan.textContent = `${usuario.data} - ${usuario.nome} - ${usuario.email}`;
            
            const btnExcluir = document.createElement('button');
            btnExcluir.textContent = 'Excluir';
            btnExcluir.className = 'admin-btn btn-delete';
            
            btnExcluir.addEventListener('click', () => excluirItem(usuario.id));

            li.appendChild(infoSpan);
            li.appendChild(btnExcluir);
            listaUsuarios.appendChild(li);
        });
    }

    if (formCadastro) {
        formCadastro.addEventListener('submit', (e) => {
            e.preventDefault();

            const nome = inputNome.value.trim();
            const email = inputEmail.value.trim();

            if (nome && email) {
                const dataAtual = new Date().toLocaleDateString('pt-BR');
                const usuarios = getUsuarios();
                
                const novoUsuario = {
                    id: Date.now().toString(),
                    nome,
                    email,
                    data: dataAtual
                };

                usuarios.push(novoUsuario);
                salvarUsuarios(usuarios);
                renderizarLista();
                
                if (inputPesquisa) inputPesquisa.value = '';

                limparCampos();
            }
        });
    }

    function limparCampos() {
        if (inputNome) inputNome.value = '';
        if (inputEmail) inputEmail.value = '';
    }

    if (btnLimpar) {
        btnLimpar.addEventListener('click', limparCampos);
    }

    function excluirItem(id) {
        const confirmar = confirm('Tem certeza que deseja excluir este usuário?');
        if (confirmar) {
            let usuarios = getUsuarios();
            usuarios = usuarios.filter(usuario => usuario.id !== id);
            salvarUsuarios(usuarios);
            pesquisar();
        }
    }

    if (btnExcluirTudo) {
        btnExcluirTudo.addEventListener('click', () => {
            const usuarios = getUsuarios();
            if (usuarios.length === 0) {
                alert('A lista já está vazia.');
                return;
            }

            const confirmar = confirm('Tem certeza que deseja EXCLUIR TODOS os usuários cadastrados?');
            if (confirmar) {
                localStorage.removeItem(STORAGE_KEY);
                if (inputPesquisa) inputPesquisa.value = '';
                renderizarLista();
            }
        });
    }

    function pesquisar() {
        if (!inputPesquisa) return;

        const termo = inputPesquisa.value.toLowerCase().trim();
        const usuarios = getUsuarios();
        
        if (termo === '') {
            renderizarLista(usuarios);
            return;
        }

        const usuariosFiltrados = usuarios.filter(usuario => 
            usuario.nome.toLowerCase().includes(termo) || 
            usuario.email.toLowerCase().includes(termo)
        );

        renderizarLista(usuariosFiltrados);
    }

    if (btnPesquisar) {
        btnPesquisar.addEventListener('click', pesquisar);
    }
    
    if (inputPesquisa) {
        inputPesquisa.addEventListener('keyup', pesquisar);
    }

    if (listaUsuarios) {
        renderizarLista();
    }
});
