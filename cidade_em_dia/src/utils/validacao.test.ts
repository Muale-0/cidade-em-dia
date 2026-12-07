import { describe, expect, it } from 'vitest';
import { apenasDigitos, cpfValido, linkValido, padraoEmail } from './validacao';

describe('apenasDigitos', () => {
  it('remove tudo que não for número', () => {
    expect(apenasDigitos('(11) 98765-4321')).toBe('11987654321');
    expect(apenasDigitos('123.456.789-09')).toBe('12345678909');
  });

  it('devolve texto vazio quando não há números', () => {
    expect(apenasDigitos('abc')).toBe('');
  });
});

describe('padraoEmail', () => {
  it('aceita e-mails válidos', () => {
    expect(padraoEmail.test('maria@exemplo.com')).toBe(true);
    expect(padraoEmail.test('rm572674@fiap.com.br')).toBe(true);
  });

  it('recusa e-mails sem @, sem domínio ou com espaço', () => {
    expect(padraoEmail.test('maria.exemplo.com')).toBe(false);
    expect(padraoEmail.test('maria@exemplo')).toBe(false);
    expect(padraoEmail.test('maria @exemplo.com')).toBe(false);
  });
});

describe('linkValido', () => {
  it('aceita links http e https', () => {
    expect(linkValido('https://exemplo.com/foto.jpg')).toBe(true);
    expect(linkValido('http://exemplo.com')).toBe(true);
    expect(linkValido('  https://exemplo.com  ')).toBe(true);
  });

  it('recusa links sem protocolo ou com espaço no meio', () => {
    expect(linkValido('exemplo.com')).toBe(false);
    expect(linkValido('ftp://exemplo.com')).toBe(false);
    expect(linkValido('https://exemplo .com')).toBe(false);
  });
});

describe('cpfValido', () => {
  it('aceita CPFs com dígitos verificadores corretos, com ou sem máscara', () => {
    expect(cpfValido('529.982.247-25')).toBe(true);
    expect(cpfValido('52998224725')).toBe(true);
  });

  it('recusa CPF com dígito verificador errado', () => {
    expect(cpfValido('529.982.247-24')).toBe(false);
  });

  it('recusa sequências repetidas e tamanhos errados', () => {
    expect(cpfValido('111.111.111-11')).toBe(false);
    expect(cpfValido('1234567890')).toBe(false);
    expect(cpfValido('')).toBe(false);
  });
});
