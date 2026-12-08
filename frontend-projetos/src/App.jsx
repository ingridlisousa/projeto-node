import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [status, setStatus] = useState('ativo');
  const [enviando, setEnviando] = useState(false);
  const [mensagem, setMensagem] = useState('');

  const [editandoId, setEditandoId] = useState(null);
  const [editTitulo, setEditTitulo] = useState('');
  const [editDescricao, setEditDescricao] = useState('');
  const [editStatus, setEditStatus] = useState('ativo');
  const [salvandoEdicao, setSalvandoEdicao] = useState(false);

  useEffect(() => {
    async function buscarProjetos() {
      try {
        const resposta = await fetch(`${API_URL}/projetos`);
        if (!resposta.ok) {
          throw new Error('Não foi possível carregar os projetos.');
        }
        const dados = await resposta.json();
        setProjetos(Array.isArray(dados) ? dados : (dados.projetos || []));
      } catch (err) {
        setErro(err.message || 'Erro ao conectar com a API.');
      } finally {
        setCarregando(false);
      }
    }

    buscarProjetos();
  }, []);

  async function criarProjeto(evento) {
    evento.preventDefault();
    setMensagem('');

    if (!titulo.trim()) {
      setMensagem('Informe um título para o projeto.');
      return;
    }

    try {
      setEnviando(true);

      const resposta = await fetch(`${API_URL}/projetos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          titulo: titulo.trim(),
          descricao: descricao.trim() || null,
          status,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Erro ao criar projeto.');
      }

      const novoProjeto = dados.id ? dados : (dados.projeto || dados);
      setProjetos((listaAtual) => [novoProjeto, ...listaAtual]);

      setTitulo('');
      setDescricao('');
      setStatus('ativo');
      setMensagem('Projeto criado com sucesso!');
    } catch (err) {
      setMensagem(err.message || 'Erro ao criar projeto.');
    } finally {
      setEnviando(false);
    }
  }

  async function excluirProjeto(id) {
    setMensagem('');

    try {
      const resposta = await fetch(`${API_URL}/projetos/${id}`, {
        method: 'DELETE',
      });

      if (!resposta.ok) {
        const dados = await resposta.json();
        throw new Error(dados.erro || 'Erro ao excluir projeto.');
      }

      setProjetos((listaAtual) => listaAtual.filter((item) => item.id !== id));
      setMensagem('Projeto excluído com sucesso!');
    } catch (err) {
      setMensagem(err.message || 'Erro ao excluir projeto.');
    }
  }

  function iniciarEdicao(item) {
  setMensagem('');
  setEditandoId(item.id);
  setEditTitulo(item.titulo);
  setEditDescricao(item.descricao || '');
  setEditStatus(item.status);
}

function cancelarEdicao() {
  setEditandoId(null);
  setEditTitulo('');
  setEditDescricao('');
  setEditStatus('ativo');
}

async function salvarEdicao(evento, id) {
  evento.preventDefault();
  setMensagem('');

  if (!editTitulo.trim()) {
    setMensagem('Informe um título para atualizar o projeto.');
    return;
  }

  try {
    setSalvandoEdicao(true);

    const resposta = await fetch(`${API_URL}/projetos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        titulo: editTitulo.trim(),
        descricao: editDescricao.trim() || null,
        status: editStatus,
      }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro || 'Erro ao atualizar projeto.');
    }

    const projetoAtualizado = dados.id ? dados : (dados.projeto || dados);
    setProjetos((listaAtual) =>
      listaAtual.map((item) => (item.id === id ? projetoAtualizado : item))
    );

    cancelarEdicao();
    setMensagem('Projeto atualizado com sucesso!');
  } catch (err) {
    setMensagem(err.message || 'Erro ao atualizar projeto.');
  } finally {
    setSalvandoEdicao(false);
  }
}

  return (
    <main style={{ maxWidth: 720, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Projetos</h1>

      <form onSubmit={criarProjeto} style={{ marginBottom: '1.5rem' }}>
        <div>
          <label htmlFor="titulo">Título</label>
          <input
            id="titulo"
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex.: Landing page de portfólio"
          />
        </div>

        <div>
          <label htmlFor="descricao">Descrição</label>
          <textarea
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Detalhes opcionais do projeto"
          />
        </div>

        <div>
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="ativo">ativo</option>
            <option value="pausado">pausado</option>
            <option value="concluido">concluido</option>
          </select>
        </div>

        <button type="submit" disabled={enviando}>
          {enviando ? 'Salvando...' : 'Criar projeto'}
        </button>

        {mensagem && <p>{mensagem}</p>}
      </form>

      {carregando && <p>Carregando...</p>}
      {erro && <p style={{ color: 'crimson' }}>{erro}</p>}

      {!carregando && !erro && (
        <ul>
          {projetos.map((item) => (
            <li key={item.id}>
                {editandoId === item.id ? (
                  <form onSubmit={(e) => salvarEdicao(e, item.id)}>
                    <div>
                      <input
                        type="text"
                        value={editTitulo}
                        onChange={(e) => setEditTitulo(e.target.value)}
                        placeholder="Título do projeto"
                      />
                    </div>

                    <div>
                      <textarea
                        value={editDescricao}
                        onChange={(e) => setEditDescricao(e.target.value)}
                        placeholder="Descrição opcional"
                      />
                    </div>

                    <div>
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                      >
                        <option value="ativo">ativo</option>
                        <option value="pausado">pausado</option>
                        <option value="concluido">concluido</option>
                      </select>
                    </div>

                    <button type="submit" disabled={salvandoEdicao}>
                      {salvandoEdicao ? 'Salvando...' : 'Salvar'}
                    </button>{' '}
                    <button type="button" onClick={cancelarEdicao}>
                      Cancelar
                    </button>
                  </form>
                ) : (
                  <>
                    <strong>{item.titulo}</strong> ({item.status})
                    {item.descricao ? ` — ${item.descricao}` : ''}{' '}
                    <button type="button" onClick={() => iniciarEdicao(item)}>
                      Editar
                    </button>{' '}
                    <button type="button" onClick={() => excluirProjeto(item.id)}>
                      Excluir
                    </button>
                  </>
                )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;