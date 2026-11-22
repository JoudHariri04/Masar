import { Link } from 'react-router';
import MajorCard from '../components/MajorCard';
import majors from '../data/majors.json';
import { useLanguage } from '../contexts/LanguageContext';

const text = {
  en: {
    title: 'The four majors',
    intro: 'Same faculty, very different days. Pick a major to see its courses, careers and free things to try.',
    notSure: 'Not sure yet?',
    quiz: 'Take the quiz'
  },
  ar: {
    title: 'التخصصات الأربعة',
    intro: 'كلية واحدة وأيام مختلفة تماماً. اختر تخصصاً لترى مقرراته ووظائفه وأشياء مجانية تجربها.',
    notSure: 'لم تقرر بعد؟',
    quiz: 'ابدأ الاختبار'
  }
};

export default function Home() {
  const { lang } = useLanguage();
  const t = text[lang];

  return (
    <div className="page">
      <h1>{t.title}</h1>
      <p className="lead">{t.intro}</p>

      <div className="grid">
        {majors.map((major) => (
          <MajorCard key={major.id} major={major} />
        ))}
      </div>

      <div className="box dark">
        <h2>{t.notSure}</h2>
        <Link to="/quiz" className="btn btn-main">{t.quiz}</Link>
      </div>
    </div>
  );
}
