import { formatCentsToReais, parseReaisToCents } from './money';

describe('money helpers', () => {
  it('converte reais com virgula para centavos', () => {
    expect(parseReaisToCents('15,50')).toBe(1550);
  });

  it('formata centavos em reais', () => {
    expect(formatCentsToReais(1000)).toBe('R$ 10,00');
  });
});
