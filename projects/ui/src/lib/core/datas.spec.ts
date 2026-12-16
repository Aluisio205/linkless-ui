import {
  ajustarHora, dentroDoLimite, formatarData, gradeDoMes, horaAgora, lerData, lerHora, mascararData, mascararHora,
  mudarMesAno, partesDaData, prenderNoLimite, somarDias, somarMeses
} from './datas';

describe('datas', () => {
  it('confere se a data existe', () => {
    expect(partesDaData('2026-02-29')).toBeNull();
    expect(partesDaData('2028-02-29')).toEqual({ ano: 2028, mes: 2, dia: 29 });
    expect(partesDaData('2026-13-01')).toBeNull();
    expect(partesDaData('')).toBeNull();
  });

  it('soma dias e meses', () => {
    expect(somarDias('2026-12-31', 1)).toBe('2027-01-01');
    expect(somarDias('2026-03-01', -1)).toBe('2026-02-28');
    expect(somarMeses('2026-01-31', 1)).toBe('2026-02-28');
    expect(somarMeses('2026-01-15', -1)).toBe('2025-12-15');
    expect(mudarMesAno('2026-03-31', 2026, 4)).toBe('2026-04-30');
  });

  it('monta a grade do mês começando no domingo', () => {
    const g = gradeDoMes(2026, 12);
    expect(g).toHaveLength(42);
    expect(g[0]).toEqual({ iso: '2026-11-29', dia: 29, doMes: false });
    expect(g[2]).toEqual({ iso: '2026-12-01', dia: 1, doMes: true });
    expect(g.filter((d) => d.doMes)).toHaveLength(31);
  });

  it('mascara e lê a data nas duas ordens', () => {
    expect(mascararData('16a12')).toBe('16/12');
    expect(mascararData('16/1')).toBe('16/1');
    expect(mascararData('161220269')).toBe('16/12/2026');
    expect(lerData('16/12/2026', 'dma')).toBe('2026-12-16');
    expect(lerData('12/16/2026', 'mda')).toBe('2026-12-16');
    expect(lerData('31/02/2026', 'dma')).toBeNull();
    expect(lerData('16/12/20', 'dma')).toBeNull();
    expect(formatarData('2026-12-16', 'dma')).toBe('16/12/2026');
    expect(formatarData('2026-12-16', 'mda')).toBe('12/16/2026');
    expect(formatarData('', 'dma')).toBe('');
  });

  it('respeita mínimo e máximo', () => {
    expect(dentroDoLimite('2026-12-16', '2026-12-01', '2026-12-31')).toBe(true);
    expect(dentroDoLimite('2026-11-30', '2026-12-01', null)).toBe(false);
    expect(prenderNoLimite('2027-01-05', null, '2026-12-31')).toBe('2026-12-31');
  });

  it('mascara, lê e ajusta a hora', () => {
    expect(mascararHora('0830')).toBe('08:30');
    expect(mascararHora('08')).toBe('08');
    expect(lerHora('08:30')).toBe('08:30');
    expect(lerHora('24:00')).toBeNull();
    expect(ajustarHora('23:59', 'hora', 1)).toBe('00:59');
    expect(ajustarHora('08:00', 'minuto', -1)).toBe('08:59');
    expect(ajustarHora('08:07', 'minuto', 1, 15)).toBe('08:15');
    expect(ajustarHora('08:07', 'minuto', -1, 15)).toBe('08:00');
    expect(ajustarHora('08:50', 'minuto', 1, 15)).toBe('08:00');
    expect(horaAgora(15, new Date(2026, 11, 16, 9, 44))).toBe('09:30');
  });
});
