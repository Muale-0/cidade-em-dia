import { describe, expect, it } from 'vitest';
import { infoStatus, listaStatus, statusEncerrado, transicoesPermitidas } from './status';

describe('status das ocorrências', () => {
  it('tem rótulo e descrição para todos os status', () => {
    for (const status of listaStatus) {
      expect(infoStatus[status].rotulo).not.toBe('');
      expect(infoStatus[status].descricao).not.toBe('');
    }
  });

  it('segue o fluxo registrada → análise → execução → concluída', () => {
    expect(transicoesPermitidas.REGISTRADA).toContain('EM_ANALISE');
    expect(transicoesPermitidas.EM_ANALISE).toContain('EM_EXECUCAO');
    expect(transicoesPermitidas.EM_EXECUCAO).toContain('CONCLUIDA');
  });

  it('não permite voltar de um status final', () => {
    expect(transicoesPermitidas.CONCLUIDA).toEqual([]);
    expect(transicoesPermitidas.DESCARTADA).toEqual([]);
  });

  it('considera encerradas só as concluídas e descartadas', () => {
    expect(statusEncerrado('CONCLUIDA')).toBe(true);
    expect(statusEncerrado('DESCARTADA')).toBe(true);
    expect(statusEncerrado('REGISTRADA')).toBe(false);
    expect(statusEncerrado('EM_EXECUCAO')).toBe(false);
  });
});
