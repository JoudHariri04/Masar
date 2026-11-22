import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';

const text = {
  en: {
    small: 'For first-year FCIT students · KAU',
    title: 'Welcome to FCIT. Let\'s find your major.',
    intro: 'Soon you will choose one of four majors: Computer Science, Information Technology, Information Systems or Cybersecurity. Masar helps you choose with confidence instead of guessing.',
    start: 'Explore the majors',
    quiz: 'Take the quiz',
    howTitle: 'How it works',
    steps: [
      'Read about each major: courses, careers and what it is really like.',
      'Take a 12-question quiz to see which major fits you.',
      'Try free weekend challenges and resources for the majors you like.'
    ],
    facts: [
      ['1985', 'CS department opened at KAU'],
      ['2006', 'FCIT became its own faculty'],
      ['4', 'departments (Cybersecurity is the newest)']
    ]
  },
  ar: {
    small: 'لطلاب السنة الأولى في كلية الحاسبات · جامعة الملك عبدالعزيز',
    title: 'أهلاً بك في كلية الحاسبات. لنجد تخصصك.',
    intro: 'قريباً ستختار تخصصاً من أربعة: علوم الحاسبات أو تقنية المعلومات أو نظم المعلومات أو الأمن السيبراني. مسار يساعدك على الاختيار بثقة بدلاً من التخمين.',
    start: 'استكشف التخصصات',
    quiz: 'ابدأ الاختبار',
    howTitle: 'كيف يعمل',
    steps: [
      'اقرأ عن كل تخصص: المقررات والوظائف وكيف هو فعلاً.',
      'أجب عن اختبار من 12 سؤالاً لتعرف التخصص الأنسب لك.',
      'جرّب تحديات ومصادر مجانية للتخصصات التي أعجبتك.'
    ],
    facts: [
      ['1985', 'افتتاح قسم علوم الحاسبات في الجامعة'],
      ['2006', 'أصبحت الحاسبات كلية مستقلة'],
      ['4', 'أقسام، أحدثها الأمن السيبراني']
    ]
  }
};

export default function Welcome() {
  const { lang } = useLanguage();
  const t = text[lang];

  return (
    <div className="page">
      <section className="hero">
        <p className="label">{t.small}</p>
        <h1>{t.title}</h1>
        <p className="lead">{t.intro}</p>
        <div className="buttons">
          <Link to="/majors" className="btn btn-main">{t.start}</Link>
          <Link to="/quiz" className="btn">{t.quiz}</Link>
        </div>
      </section>

      <div className="facts">
        {t.facts.map((fact) => (
          <div key={fact[0]} className="fact">
            <strong>{fact[0]}</strong>
            <span>{fact[1]}</span>
          </div>
        ))}
      </div>

      <h2>{t.howTitle}</h2>
      <ol className="steps">
        {t.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
