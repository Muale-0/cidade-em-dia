import { describe, expect, it } from 'vitest';
import { formatarData, formatarDataHora, plural, primeiroNome } from './formatacao';

describe('formatarData', () => {
  it('converte a data da API para o padrão brasileiro', () => {
    expect(formatarData('2026-11-10T14:30:00')).toBe('10/11/2026');
  });

  it('devolve o texto original quando a data é inválida', () => {
    expect(formatarData('data-invalida')).toBe('data-invalida');
  });
});

describe('formatarDataHora', () => {
  it('mostra data e hora no padrão brasileiro', () => {
    expect(formatarDataHora('2026-11-10T14:30:00')).toBe('10/11/2026, 14:30');
  });

  it('devolve o texto original quando a data é inválida', () => {
    expect(formatarDataHora('')).toBe('');
  });
});

describe('primeiroNome', () => {
  it('pega só o primeiro nome', () => {
    expect(primeiroNome('Maria Souza')).toBe('Maria');
    expect(primeiroNome('  Murilo Martins de Campos ')).toBe('Murilo');
  });
});

describe('plural', () => {
  it('usa o singular só para 1', () => {
    expect(plural(1, 'dia', 'dias')).toBe('1 dia');
    expect(plural(0, 'dia', 'dias')).toBe('0 dias');
    expect(plural(19, 'dia', 'dias')).toBe('19 dias');
  });
});
