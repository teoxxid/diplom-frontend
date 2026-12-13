const sections = [
  { title: 'Таблицы', description: 'Текущие показания объектов', id: 'table/Energo', icon: 'table' },
  { title: 'Мнемосхемы', description: 'Технологические схемы', id: 'mnemo/Energo', icon: 'network' },
  { title: 'Графики', description: 'Динамика параметров', id: 'graphics/graphic', icon: 'chart' },
  { title: 'Аномалии', description: 'Результаты анализа данных', id: 'anomalies', icon: 'alert' },
];

export function HomePage({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <div className="workspace-home">
      <section className="workspace-intro">
        <p className="eyebrow">АО «НТЭК» / СДТУ</p>
        <h2>Информационная система СДТУ</h2>
        <p>Мониторинг технологических параметров объектов тепло- и электроэнергетики</p>
      </section>
      <section aria-labelledby="sections-title">
        <h3 id="sections-title" className="workspace-section-title">Рабочие разделы</h3>
        <div className="workspace-grid">
          {sections.map((section) => (
            <button type="button" className="workspace-tile" key={section.id} onClick={() => onNavigate(section.id)}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {section.icon === 'table' ? <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M10 9v11"/></> : section.icon === 'network' ? <><rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5H5v5M12 12h7v5"/></> : section.icon === 'chart' ? <path d="M3 3v18h18M6 15l5-6 4 3 6-7"/> : <><path d="M12 3 2 21h20L12 3Z M12 9v5"/><circle cx="12" cy="17" r=".5"/></>}
              </svg>
              <span className="workspace-tile-title">
                {section.title}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </span>
              <span className="workspace-tile-description">{section.description}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="card corporate-legend">
        <h3>Условные обозначения</h3>
        <div className="legend-grid">
          <div className="legend-item"><span className="legend-value">125,4</span><span>Достоверные показания</span></div>
          <div className="legend-item"><span className="legend-value legend-invalid">125,4</span><span>Недостоверные показания</span></div>
          <div className="legend-item"><span className="legend-value">Вкл.</span><span>Объект включен</span></div>
          <div className="legend-item"><span className="legend-value legend-off">Выкл.</span><span>Объект выключен</span></div>
          <div className="legend-item"><span className="legend-value legend-missing">-</span><span>Данные отсутствуют</span></div>
        </div>
      </section>
      <footer className="workspace-footer">Служба средств диспетчерского и технологического управления АО «НТЭК»</footer>
    </div>
  );
}
