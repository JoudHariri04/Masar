import { Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import ThemeToggle from './ThemeToggle';

const text = {
  en: { majors: 'Majors', quiz: 'Quiz', resources: 'Resources', login: 'Log in', profile: 'Profile', other: 'عربي' },
  ar: { majors: 'التخصصات', quiz: 'الاختبار', resources: 'المصادر', login: 'تسجيل الدخول', profile: 'ملفي', other: 'English' }
};

export default function Navbar() {
  const { user } = useAuth();
  const { lang, toggleLang } = useLanguage();
  const t = text[lang];

  return (
    <nav className="navbar">
      <Link to="/" className="logo"><img src="/favicon.svg" alt="Masar logo" /><span>Masar | مسار</span></Link>
      <div className="nav-links">
        <Link to="/majors">{t.majors}</Link>
        <Link to="/quiz">{t.quiz}</Link>
        <Link to="/resources">{t.resources}</Link>
        {user ? <Link to="/profile">{t.profile}</Link> : <Link to="/login">{t.login}</Link>}
        <div className="nav-controls">
          <ThemeToggle />
          <button type="button" className="btn language-toggle" onClick={toggleLang}>{t.other}</button>
        </div>
      </div>
    </nav>
  );
}
