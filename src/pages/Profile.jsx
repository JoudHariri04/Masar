import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import ResourceCard from '../components/ResourceCard';
import resources from '../data/resources.json';
import majors from '../data/majors.json';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { getFavorites, toggleFavorite, getResult } from '../storage';

const text = {
  en: {
    hello: 'Hi',
    nameLabel: 'Change your name',
    save: 'Save',
    saved: 'Name saved!',
    result: 'Your last quiz result',
    noResult: "You haven't taken the quiz yet.",
    takeQuiz: 'Take the quiz',
    favorites: 'Your saved resources',
    noFavorites: 'You have no saved resources yet.',
    browse: 'Browse resources',
    logout: 'Log out'
  },
  ar: {
    hello: 'أهلاً',
    nameLabel: 'غيّر اسمك',
    save: 'حفظ',
    saved: 'تم حفظ الاسم!',
    result: 'آخر نتيجة لك في الاختبار',
    noResult: 'لم تُجب عن الاختبار بعد.',
    takeQuiz: 'ابدأ الاختبار',
    favorites: 'مصادرك المحفوظة',
    noFavorites: 'لا توجد مصادر محفوظة بعد.',
    browse: 'تصفح المصادر',
    logout: 'تسجيل الخروج'
  }
};

export default function Profile() {
  const { user, logout, changeName } = useAuth();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const t = text[lang];

  const [name, setName] = useState(user.displayName || '');
  const [message, setMessage] = useState('');
  const [favorites, setFavorites] = useState(getFavorites(user.uid));

  const result = getResult(user.uid);
  const savedResources = resources.filter((r) => favorites.includes(r.id));

  async function handleName(e) {
    e.preventDefault();
    if (name.trim() === '') return;
    await changeName(name);
    setMessage(t.saved);
  }

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <div className="page">
      <h1>{t.hello}, {user.displayName}</h1>
      <p className="small">{user.email}</p>

      <form onSubmit={handleName} className="inline-form">
        <label>
          {t.nameLabel}
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <button type="submit" className="btn">{t.save}</button>
      </form>
      {message && <p className="success">{message}</p>}

      <h2>{t.result}</h2>
      {result ? (
        <div className="box">
          <p className="small">{result.date}</p>
          {majors.map((major) => (
            <div key={major.id} className="score">
              <div className="score-label">
                <span>{major.name[lang]}</span>
                <strong>{result.scores[major.id]}%</strong>
              </div>
              <div className="bar">
                <div className={'bar-fill ' + major.id} style={{ width: result.scores[major.id] + '%' }}></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>
          {t.noResult} <Link to="/quiz">{t.takeQuiz}</Link>
        </p>
      )}

      <h2>{t.favorites}</h2>
      {savedResources.length === 0 && (
        <p>
          {t.noFavorites} <Link to="/resources">{t.browse}</Link>
        </p>
      )}
      <div className="grid">
        {savedResources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            isSaved={true}
            onSave={(id) => setFavorites(toggleFavorite(user.uid, id))}
          />
        ))}
      </div>

      <button className="btn logout" onClick={handleLogout}>{t.logout}</button>
    </div>
  );
}
