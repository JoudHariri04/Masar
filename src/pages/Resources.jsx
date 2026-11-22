import { useState, useEffect } from 'react';
import ResourceCard from '../components/ResourceCard';
import resources from '../data/resources.json';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { getFavorites, toggleFavorite } from '../storage';

const text = {
  en: {
    title: 'Free resources',
    intro: 'Courses, videos and practice sites for each major. All free.',
    search: 'Search',
    major: 'Major',
    language: 'Language',
    all: 'All',
    arabic: 'Arabic',
    english: 'English',
    found: 'resources found',
    none: 'Nothing matches your search.'
  },
  ar: {
    title: 'مصادر مجانية',
    intro: 'دورات وفيديوهات ومواقع تدريب لكل تخصص. كلها مجانية.',
    search: 'ابحث',
    major: 'التخصص',
    language: 'اللغة',
    all: 'الكل',
    arabic: 'العربية',
    english: 'الإنجليزية',
    found: 'مصدراً',
    none: 'لا توجد نتائج.'
  }
};

export default function Resources() {
  const { user } = useAuth();
  const { lang } = useLanguage();
  const t = text[lang];

  const [search, setSearch] = useState('');
  const [major, setMajor] = useState('all');
  const [language, setLanguage] = useState('all');
  const [favorites, setFavorites] = useState([]);

  // load this user's saved resources
  useEffect(() => {
    if (user) {
      setFavorites(getFavorites(user.uid));
    }
  }, [user]);

  function handleSave(id) {
    setFavorites(toggleFavorite(user.uid, id));
  }

  // filter the list by search text, major and language
  const filtered = resources.filter((r) => {
    const words = (r.title.en + ' ' + r.title.ar + ' ' + r.desc.en + ' ' + r.desc.ar).toLowerCase();
    if (search && !words.includes(search.toLowerCase())) return false;
    if (major !== 'all' && !r.majors.includes(major)) return false;
    if (language !== 'all' && r.lang !== language) return false;
    return true;
  });

  return (
    <div className="page">
      <h1>{t.title}</h1>
      <p className="lead">{t.intro}</p>

      <div className="filters">
        <label>
          {t.search}
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        <label>
          {t.major}
          <select value={major} onChange={(e) => setMajor(e.target.value)}>
            <option value="all">{t.all}</option>
            <option value="cs">CS</option>
            <option value="it">IT</option>
            <option value="is">IS</option>
            <option value="cyber">Cyber</option>
          </select>
        </label>
        <label>
          {t.language}
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="all">{t.all}</option>
            <option value="ar">{t.arabic}</option>
            <option value="en">{t.english}</option>
          </select>
        </label>
      </div>

      <p>{filtered.length} {t.found}</p>
      {filtered.length === 0 && <p>{t.none}</p>}

      <div className="grid">
        {filtered.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            isSaved={favorites.includes(resource.id)}
            onSave={user ? handleSave : null}
          />
        ))}
      </div>
    </div>
  );
}
