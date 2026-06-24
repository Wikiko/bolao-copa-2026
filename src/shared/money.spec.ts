import { formatCentsToReais, parseReaisToCents } from './money';

describe('money helpers', () => {
  it('converte reais com virgula para centavos', () => {
    expect(parseReaisToCents('15,50')).toBe(1550);
  });

  it('converte reais com ponto de milhar para centavos', () => {
    expect(parseReaisToCents('1.234,56')).toBe(123456);
  });

  it('formata centavos em reais', () => {
    expect(formatCentsToReais(1000)).toBe('R$ 10,00');
  });

  it('formata centavos com centavos quebrados em reais', () => {
    expect(formatCentsToReais(1550)).toBe('R$ 15,50');
  });
});
