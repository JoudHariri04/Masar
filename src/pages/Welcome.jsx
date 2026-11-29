import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';

const text = {
  en: {
    small: 'Your journey into the world of technology starts here',
    title: 'Where will tech take you? Let\'s find out!',
    intro: 'Four majors, each opening the door to a different world of ideas and opportunities. Explore Computer Science, Information Technology, Information Systems, and Cybersecurity. Discover what each field has to offer and find the one that matches your interests and passion.',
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
      ['4', 'departments']
    ]
  },
  ar: {
    small: "رحلتك في عالم التقنية تبدأ من هنا",
    title: "عالم التقنية واسع... وين مكانك فيه؟",
    intro: "أمامك أربعة تخصصات، ولكل واحد منها عالم مختلف من الأفكار والفرص. تعرّفي على علوم الحاسبات، وتقنية المعلومات، ونظم المعلومات، والأمن السيبراني، واكتشفي المجال الأقرب لاهتماماتك وشغفك.",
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
      ['4', 'أقسام']
    ]
  }
};

export default function Welcome() {
  const { lang } = useLanguage();
  const t = text[lang];

  return (
    <div className="page">
      <section className="hero hero-with-mascot">
        <div className="hero-layout">
          <div className="hero-visual" aria-hidden="true">
            <div className="mascot-speech">{lang === 'ar' ? 'مرحباً بك في مسار' : 'Welcome to Masar!'}</div>
            <img
              className="masar-mascot"
              src="/masar-robot.png"
              alt=""
              fetchPriority="high"
            />
          </div>

          <div className="hero-copy" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <p className="label">{t.small}</p>
            <h1>{t.title}</h1>
            <p className="lead">{t.intro}</p>
            <div className="buttons">
              <Link to="/majors" className="btn btn-main">{t.start}</Link>
              <Link to="/quiz" className="btn">{t.quiz}</Link>
            </div>
          </div>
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
