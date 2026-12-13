import { describe, expect, it } from 'vitest';
import { filterTelemetry, getDemoHistory, getDemoTelemetry } from '../data/mock-telemetry';
import { findMenuItem, findMenuPath } from '../data/menu';

describe('навигация', () => {
  it('находит вложенную страницу котлов ТЭЦ-1', () => {
    expect(findMenuItem('table/TEC_1_Boilers')?.title).toBe('Котлы ТЭЦ-1');
    expect(findMenuPath('table/TEC_1_Boilers')).toEqual([
      'Таблицы', 'ОДС', 'ТЭЦ-1', 'Котлы ТЭЦ-1',
    ]);
  });

  it('не находит неизвестный маршрут', () => {
    expect(findMenuItem('table/unknown')).toBeNull();
  });
});

describe('демонстрационная телеметрия', () => {
  const rows = getDemoTelemetry('table/TEC_1');

  it('не изменяется при повторном обращении', () => {
    expect(rows).toEqual(getDemoTelemetry('table/TEC_1'));
  });

  it('фильтрует одновременно по поиску, типу и качеству', () => {
    const result = filterTelemetry(rows, 'мощност', 'ТИ', 'valid');
    expect(result.length).toBe(2);
    expect(result.every((item) => item.kind === 'ТИ' && item.quality === 'valid')).toBe(true);
  });

  it('не подменяет отсутствие значения нулем', () => {
    const missing = rows.find((row) => row.quality === 'missing');
    expect(missing?.value).toBeNull();
  });

  it('возвращает 48 точек истории за сутки', () => {
    const history = getDemoHistory('load-general');
    expect(history).toHaveLength(48);
    expect(history[0]?.time).toBe('00:00');
    expect(history[47]?.time).toBe('23:30');
  });
});
