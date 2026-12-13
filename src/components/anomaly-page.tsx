import { useState } from 'react';
const examples = [
  { id: 'QY2010', source: 'SQLTLM', name: 'Активная мощность', time: '10:14', reason: 'Резкое изменение значения', level: 'Предупреждение' },
  { id: 'QY2050', source: 'SQLTLM2', name: 'Температура воды', time: '10:20', reason: 'Выход за условный диапазон', level: 'Критическое' },
];
export function AnomalyPage() {
  const [filter, setFilter] = useState('all');
  const rows = examples.filter(row => filter === 'all' || row.level === filter);
  return <section className="card data-card"><div className="table-heading"><div><h3>Журнал аномалий</h3><p>Учебные примеры результатов. Алгоритм ИИ еще не подключен.</p></div><select aria-label="Уровень" value={filter} onChange={e => setFilter(e.target.value)}><option value="all">Все уровни</option><option>Предупреждение</option><option>Критическое</option></select></div><div className="table-scroll"><table className="telemetry-table"><thead><tr>{['ID','Источник','Параметр','Время','Описание','Уровень'].map(x => <th key={x}>{x}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row.id}><td>{row.id}</td><td>{row.source}</td><td>{row.name}</td><td>{row.time}</td><td>{row.reason}</td><td>{row.level}</td></tr>)}</tbody></table></div></section>;
}
