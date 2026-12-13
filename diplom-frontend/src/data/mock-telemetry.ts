export type Quality = 'valid' | 'invalid' | 'missing';
export type ParameterKind = 'ТИ' | 'ТС';

export interface TelemetryRow {
  id: string;
  source: 'SQLTLM' | 'SQLTLM2';
  name: string;
  kind: ParameterKind;
  value: number | null;
  unit: string;
  quality: Quality;
  measuredAt: string;
}

export interface HistoryPoint {
  time: string;
  value: number;
}

// Учебные значения, НЕ фактические данные предприятия.
const PARAMETERS: Array<{ name: string; kind: ParameterKind; base: number; unit: string }> = [
  { name: 'Активная мощность', kind: 'ТИ', base: 28.5, unit: 'МВт' },
  { name: 'Реактивная мощность', kind: 'ТИ', base: 11.4, unit: 'Мвар' },
  { name: 'Напряжение', kind: 'ТИ', base: 110.2, unit: 'кВ' },
  { name: 'Частота сети', kind: 'ТИ', base: 50.01, unit: 'Гц' },
  { name: 'Температура воды', kind: 'ТИ', base: 68.3, unit: '°C' },
  { name: 'Давление', kind: 'ТИ', base: 5.4, unit: 'МПа' },
  { name: 'Расход', kind: 'ТИ', base: 240.2, unit: 'м³/ч' },
  { name: 'Положение выключателя', kind: 'ТС', base: 1, unit: '' },
  { name: 'Состояние насоса', kind: 'ТС', base: 1, unit: '' },
  { name: 'Состояние канала', kind: 'ТС', base: 0, unit: '' },
  { name: 'Уровень воды', kind: 'ТИ', base: 3.8, unit: 'м' },
  { name: 'Температура наружного воздуха', kind: 'ТИ', base: -18.4, unit: '°C' },
];

function seedOf(text: string): number {
  return Array.from(text).reduce((acc, letter) => acc + letter.charCodeAt(0), 0);
}

export function getDemoTelemetry(viewId: string): TelemetryRow[] {
  const seed = seedOf(viewId);
  return PARAMETERS.map((parameter, index) => {
    const quality: Quality = index === 8 ? 'invalid' : index === 10 ? 'missing' : 'valid';
    const variation = ((seed + index * 13) % 17) / 10 - 0.8;
    return {
      id: `QY${String(2010 + index * 10)}`,
      source: index % 2 === 0 ? 'SQLTLM' : 'SQLTLM2',
      name: parameter.name,
      kind: parameter.kind,
      value:
        quality === 'missing'
          ? null
          : parameter.kind === 'ТС'
            ? (seed + index) % 2
            : Math.round((parameter.base + variation) * 100) / 100,
      unit: parameter.unit,
      quality,
      measuredAt: `10:${String(10 + index * 2).padStart(2, '0')}:00`,
    };
  });
}

export function getDemoHistory(viewId: string): HistoryPoint[] {
  const seed = seedOf(viewId) % 17;
  return Array.from({ length: 48 }, (_, index) => {
    const hours = Math.floor(index / 2);
    const minutes = index % 2 ? '30' : '00';
    return {
      time: `${String(hours).padStart(2, '0')}:${minutes}`,
      value: Math.round((48 + seed * 0.4 + Math.sin(index / 4) * 8 + Math.cos(index / 2.8) * 2) * 10) / 10,
    };
  });
}

export function filterTelemetry(
  rows: TelemetryRow[],
  search: string,
  kind: 'all' | ParameterKind,
  quality: 'all' | Quality,
): TelemetryRow[] {
  const normalized = search.trim().toLocaleLowerCase('ru-RU');
  return rows.filter(
    (row) =>
      (kind === 'all' || row.kind === kind) &&
      (quality === 'all' || row.quality === quality) &&
      (`${row.id} ${row.name}`.toLocaleLowerCase('ru-RU').includes(normalized)),
  );
}
