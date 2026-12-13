import {
  getDemoHistory,
  getDemoTelemetry,
  type HistoryPoint,
  type Quality,
  type TelemetryRow,
} from '../data/mock-telemetry';

export const isDemoMode = import.meta.env.VITE_USE_MOCK !== 'false';
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api';

function isQuality(value: unknown): value is Quality {
  return value === 'valid' || value === 'invalid' || value === 'missing';
}

function isRow(value: unknown): value is TelemetryRow {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.id === 'string' &&
    (row.source === 'SQLTLM' || row.source === 'SQLTLM2') &&
    typeof row.name === 'string' &&
    (row.kind === 'ТИ' || row.kind === 'ТС') &&
    (typeof row.value === 'number' || row.value === null) &&
    typeof row.unit === 'string' &&
    isQuality(row.quality) &&
    typeof row.measuredAt === 'string'
  );
}

async function getJson(endpoint: string): Promise<unknown> {
  const response = await fetch(`${apiBaseUrl}${endpoint}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    credentials: 'same-origin',
  });
  if (!response.ok) throw new Error(`Ошибка API: HTTP ${response.status}`);
  return response.json() as Promise<unknown>;
}

export async function fetchTelemetry(viewId: string): Promise<TelemetryRow[]> {
  if (isDemoMode) return getDemoTelemetry(viewId);
  const payload = await getJson(`/telemetry/current?view=${encodeURIComponent(viewId)}`);
  // Контракт API будет уточнен при создании backend.
  const data = Array.isArray(payload) ? payload : null;
  if (!data || !data.every(isRow)) throw new Error('Неверный формат телеметрии от API');
  return data;
}

export async function fetchHistory(viewId: string): Promise<HistoryPoint[]> {
  if (isDemoMode) return getDemoHistory(viewId);
  const payload = await getJson(`/telemetry/history?view=${encodeURIComponent(viewId)}`);
  if (
    !Array.isArray(payload) ||
    !payload.every(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.time === 'string' &&
        typeof item.value === 'number',
    )
  ) {
    throw new Error('Неверный формат истории от API');
  }
  return payload as HistoryPoint[];
}
