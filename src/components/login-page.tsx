import { useState } from 'react';

export function LoginPage({ onHome }: { onHome: () => void }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [error, setError] = useState('');
  return (
    <div className="login-wrap">
      <section className="card login-card login-centered">
        <div className="login-intro">
          <span className="login-symbol" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">{signedIn ? <path d="m5 12 4 4 10-10" strokeLinecap="round" strokeLinejoin="round"/> : <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></>}</svg></span>
          <h2>{signedIn ? 'Вы вошли в систему' : 'Вход в систему'}</h2>
          <p role={signedIn ? 'status' : undefined}>{signedIn ? 'Авторизация выполнена успешно' : 'Введите учетные данные для продолжения работы'}</p>
        </div>
        {signedIn ? <button type="button" className="button primary-button" style={{ width: '100%' }} onClick={() => {setSignedIn(false);setPassword('');setShow(false);setError('');}}>Выйти из системы</button> : (
          <form onSubmit={e => {e.preventDefault(); if(name === 'demo' && password === 'demo'){setSignedIn(true);setError('');setPassword('');setShow(false);}else setError('Неверный логин или пароль');}}>
            <label>Логин<input required autoComplete="username" placeholder="Введите логин" value={name} onChange={e => setName(e.target.value)}/></label>
            <div className="password-field"><label htmlFor="login-password">Пароль</label><div className="password-input"><input id="login-password" required type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="Введите пароль" value={password} onChange={e => setPassword(e.target.value)}/><button type="button" aria-label={show ? 'Скрыть пароль' : 'Показать пароль'} aria-pressed={show} onClick={() => setShow(!show)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
              {show && <path d="m3 3 18 18" />}
            </svg></button></div></div>
            {error && <p role="alert" className="error-message">{error}</p>}
            <button className="button primary-button" type="submit">Войти в систему</button>
          </form>
        )}
        <div className="login-bottom"><button type="button" className="back-home" onClick={onHome}>Вернуться на главную</button></div>
      </section>
      <p className="login-company">АО «Норильско-Таймырская энергетическая компания»</p>
    </div>
  );
}
