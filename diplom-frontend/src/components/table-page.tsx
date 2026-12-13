import { useEffect, useState } from 'react';
import { filterTelemetry, type ParameterKind, type Quality, type TelemetryRow } from '../data/mock-telemetry';
import { fetchTelemetry } from '../services/telemetry-service';

interface TablePageProps {
  id: string;
  title: string;
}

const qualityText: Record<Quality, string> = {
  valid: 'Достоверно',
  invalid: 'Недостоверно',
  missing: 'Нет данных',
};

function formatValue(row: TelemetryRow): string {
  if (row.value === null) return '-';
  if (row.kind === 'ТС') return row.value === 1 ? 'Вкл.' : 'Выкл.';
  return `${row.value.toLocaleString('ru-RU')} ${row.unit}`.trim();
}

export function TablePage({ id, title }: TablePageProps) {
  const [rows, setRows] = useState<TelemetryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [kind, setKind] = useState<'all' | ParameterKind>('all');
  const [quality, setQuality] = useState<'all' | Quality>('all');
  const [source, setSource] = useState<'all' | TelemetryRow['source']>('all');
  const [refresh, setRefresh] = useState(0);
  const [sort, setSort] = useState<'default' | 'name' | 'source'>('default');
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchTelemetry(id)
      .then((result) => {
        if (!cancelled) {
          setRows(result);
          setError(null);
          setLoading(false);
        }
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setError(cause instanceof Error ? cause.message : 'Не удалось получить данные');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [id, refresh]);

  const filtered = filterTelemetry(rows, search, kind, quality).filter(row => source === 'all' || row.source === source);
  if (sort !== 'default') filtered.sort((a, b) => a[sort].localeCompare(b[sort], 'ru'));
  function resetFilters() { setSearch(''); setKind('all'); setQuality('all'); setSource('all'); setSort('default'); }
  return (
    <section className="card data-card">
      <div className="table-heading">
        <div>
          <span className="eyebrow">ТЕХНОЛОГИЧЕСКИЕ ПАРАМЕТРЫ</span>
          <h3>{title}</h3>
        </div>
        <div className="table-actions">
          <button type="button" className="button secondary-button" disabled={loading} onClick={() => { setLoading(true); setRefresh((x) => x + 1); }}>
            Обновить
          </button>
        </div>
      </div>
      <div className="table-summary" aria-label="Сводка технологических данных">
        {(['valid', 'invalid', 'missing'] as const).map(q => <button key={q} type="button" aria-pressed={quality === q} className="summary-item" onClick={() => setQuality(quality === q ? 'all' : q)}><span>{qualityText[q]}</span><strong>{rows.filter(row => row.quality === q).length}</strong></button>)}
      </div>
      <div className="filters">
        <label className="filter-search">
          <span className="sr-only">Поиск по параметрам</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Поиск по названию или ID" />
        </label>
        <label>
          <span className="sr-only">Тип параметра</span>
          <select value={kind} onChange={(event) => setKind(event.target.value as 'all' | ParameterKind)}>
            <option value="all">Все типы</option>
            <option value="ТИ">Телеизмерения</option>
            <option value="ТС">Телесигналы</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Качество</span>
          <select value={quality} onChange={(event) => setQuality(event.target.value as 'all' | Quality)}>
            <option value="all">Любое качество</option>
            <option value="valid">Достоверно</option>
            <option value="invalid">Недостоверно</option>
            <option value="missing">Нет данных</option>
          </select>
        </label>
        <label><span className="sr-only">Источник</span><select value={source} onChange={event => setSource(event.target.value as typeof source)}><option value="all">Все источники</option><option>SQLTLM</option><option>SQLTLM2</option></select></label>
      </div>

      <div className="table-options"><label>Сортировка <select value={sort} onChange={e => setSort(e.target.value as typeof sort)}><option value="default">Исходная</option><option value="name">По названию</option><option value="source">По источнику</option></select></label><label><input type="checkbox" checked={compact} onChange={e => setCompact(e.target.checked)} /> Компактный вид</label><button type="button" className="button secondary-button" onClick={resetFilters}>Сбросить фильтры</button></div>
      {loading ? (
        <div className="empty-state" role="status">Загрузка данных...</div>
      ) : error ? (
        <div className="empty-state error-message" role="alert">{error}</div>
      ) : (
        <div className="table-scroll">
          <table className={`telemetry-table ${compact ? 'compact-table' : ''}`}>
            <thead>
              <tr><th>ID</th><th>Источник</th><th>Технологический параметр</th><th>Тип</th><th>Значение</th><th>Качество</th><th>Время</th></tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={`${row.source}-${row.id}`}>
                  <td className="mono">{row.id}</td><td>{row.source}</td>
                  <td className="parameter-name">{row.name}</td>
                  <td><span className="kind-badge">{row.kind}</span></td>
                  <td className={`value-cell ${row.quality === 'invalid' ? 'text-invalid' : row.kind === 'ТС' && row.value === 0 ? 'value-off' : ''}`}>{formatValue(row)}</td>
                  <td><span className={`quality-badge quality-${row.quality}`}>{qualityText[row.quality]}</span></td>
                  <td className="mono">{row.measuredAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="empty-state">Ничего не найдено</div>}
        </div>
      )}
      <div className="table-footer">
        <span role="status">Показано: {filtered.length} из {rows.length}</span>
      </div>
    </section>
  );
}
