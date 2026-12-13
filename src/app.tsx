import { useEffect, useState } from 'react';
import { AnomalyPage } from './components/anomaly-page';
import { LoginPage } from './components/login-page';
import { ChartPage } from './components/chart-page';
import { Header } from './components/header';
import { HomePage } from './components/home-page';
import { MnemoPage } from './components/mnemo-page';
import { Sidebar } from './components/sidebar';
import { TablePage } from './components/table-page';
import { findMenuItem, findMenuPath } from './data/menu';

function currentIdFromHash(): string {
  const raw = window.location.hash.slice(1);
  let decoded = 'home';
  try { decoded = raw ? decodeURIComponent(raw) : 'home'; } catch { return 'home'; }
  return findMenuItem(decoded) ? decoded : 'home';
}

export default function App() {
  const [pageId, setPageId] = useState(currentIdFromHash);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const listener = () => setPageId(currentIdFromHash());
    window.addEventListener('hashchange', listener);
    return () => window.removeEventListener('hashchange', listener);
  }, []);

  function navigate(id: string) {
    if (!findMenuItem(id)) return;
    window.location.hash = encodeURIComponent(id);
    setPageId(id);
    setMenuOpen(false);
  }

  const item = findMenuItem(pageId);
  const title = item?.title ?? 'Главная';
  const path = findMenuPath(pageId);
  const description = pageId === 'home'
    ? 'Информационная система СДТУ'
    : pageId.startsWith('table/')
      ? 'Технологические параметры'
      : pageId.startsWith('mnemo/')
        ? 'Мнемосхема объекта'
        : pageId === 'anomalies' ? 'Результаты анализа' : pageId === 'login' ? 'Демонстрационный вход' : 'Графики технологических параметров';

  return (
    <>
      <Header />
      <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); document.getElementById('main-content')?.focus(); }}>К содержимому</a>
      {pageId === 'login' ? <main className="login-screen" id="main-content" tabIndex={-1}><LoginPage onHome={() => navigate('home')} /></main> : <>
      <button className="mobile-menu" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}> {menuOpen ? 'Закрыть меню' : 'Открыть меню'} </button>
      <div className={`layout ${menuOpen ? 'menu-open' : ''}`}>
        <Sidebar currentId={pageId} onNavigate={navigate} requestedSection={null} />
        <main className="content" id="main-content" tabIndex={-1}>
          {pageId !== 'home' && <><div className="breadcrumb">{path.join(' / ')}</div>
          <div className="page-heading">
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
            {pageId !== 'home' && <button className="back-home" type="button" onClick={() => navigate('home')}>На главную</button>}
          </div>
          </>}
          {pageId === 'home' ? (
            <HomePage onNavigate={navigate} />
          ) : pageId.startsWith('table/') ? (
            <TablePage key={pageId} id={pageId} title={title} />
          ) : pageId.startsWith('mnemo/') ? (
            <MnemoPage title={title} />
          ) : pageId.startsWith('graphics/') ? (
            <ChartPage />
          ) : pageId === 'anomalies' ? (
            <AnomalyPage />

          ) : null}
        </main>
      </div>
      </>}
    </>
  );
}
