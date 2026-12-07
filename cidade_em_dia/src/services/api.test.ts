import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// O endereço da API é lido quando o módulo carrega, então o módulo é
// importado de novo em cada teste, depois de definir a variável de ambiente.
async function carregarApi() {
  vi.resetModules();
  return import('./api');
}

function respostaFalsa(status: number, corpo?: unknown) {
  return new Response(corpo === undefined ? null : JSON.stringify(corpo), { status });
}

beforeEach(() => {
  vi.stubEnv('VITE_API_URL', 'https://api.exemplo.com/');
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('requisitar', () => {
  it('monta o endereço sem barra duplicada e devolve o JSON', async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respostaFalsa(200, [{ id: 1 }]));
    vi.stubGlobal('fetch', fetchFalso);
    const { requisitar } = await carregarApi();

    const dados = await requisitar<{ id: number }[]>('/ocorrencias');

    expect(dados).toEqual([{ id: 1 }]);
    expect(fetchFalso).toHaveBeenCalledWith('https://api.exemplo.com/ocorrencias', expect.anything());
  });

  it('envia o corpo como JSON nas requisições POST', async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respostaFalsa(201, { id: 7 }));
    vi.stubGlobal('fetch', fetchFalso);
    const { requisitar } = await carregarApi();

    await requisitar('/ocorrencias', 'POST', { titulo: 'Buraco' });

    const [, opcoes] = fetchFalso.mock.calls[0];
    expect(opcoes.method).toBe('POST');
    expect(opcoes.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(opcoes.body).toBe(JSON.stringify({ titulo: 'Buraco' }));
  });

  it('aceita respostas 204 sem corpo', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respostaFalsa(204)));
    const { requisitar } = await carregarApi();

    await expect(requisitar('/ocorrencias/1', 'DELETE')).resolves.toBeUndefined();
  });

  it('repassa a mensagem e os campos inválidos de um erro 400', async () => {
    const corpo = {
      mensagem: 'Dados inválidos.',
      campos: [{ campo: 'titulo', mensagem: 'Informe o título.' }],
    };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respostaFalsa(400, corpo)));
    const { requisitar, ErroApi } = await carregarApi();

    const erro = await requisitar('/ocorrencias', 'POST', {}).catch((e: unknown) => e);

    expect(erro).toBeInstanceOf(ErroApi);
    expect(erro).toMatchObject({ status: 400, message: 'Dados inválidos.', campos: corpo.campos });
  });

  it('informa o id da ocorrência que já existe no mesmo local', async () => {
    const corpo = { mensagem: 'Já existe uma ocorrência parecida.', ocorrenciaExistenteId: 42 };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respostaFalsa(409, corpo)));
    const { requisitar } = await carregarApi();

    await expect(requisitar('/ocorrencias', 'POST', {})).rejects.toMatchObject({
      status: 409,
      ocorrenciaExistenteId: 42,
    });
  });

  it('usa uma mensagem própria em erros 500, sem mostrar detalhes internos', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respostaFalsa(500, { mensagem: 'NullPointerException' })));
    const { requisitar } = await carregarApi();

    await expect(requisitar('/ocorrencias')).rejects.toThrow(
      'A API está com problemas. Tente novamente em instantes.',
    );
  });

  it('avisa quando não consegue conectar à API', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    const { requisitar } = await carregarApi();

    await expect(requisitar('/ocorrencias')).rejects.toMatchObject({ status: 0 });
  });

  it('avisa quando o endereço da API não foi configurado', async () => {
    vi.stubEnv('VITE_API_URL', '');
    const { requisitar } = await carregarApi();

    await expect(requisitar('/ocorrencias')).rejects.toThrow('VITE_API_URL');
  });
});

describe('mensagemDeErro', () => {
  it('devolve a mensagem de um Error ou um texto padrão', async () => {
    const { mensagemDeErro } = await carregarApi();

    expect(mensagemDeErro(new Error('Falhou'))).toBe('Falhou');
    expect(mensagemDeErro('qualquer coisa')).toBe('Ocorreu um erro inesperado.');
  });
});
