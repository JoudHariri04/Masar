import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import ResourceCard from '../components/ResourceCard';
import majors from '../data/majors.json';
import tasters from '../data/tasters.json';
import resources from '../data/resources.json';
import { useLanguage } from '../contexts/LanguageContext';

// what to search on github for each major
const githubTopics = {
  cs: 'algorithms',
  it: 'self-hosted',
  is: 'business-intelligence',
  cyber: 'ctf'
};

const text = {
  en: {
    back: '← All majors',
    love: "You'll love it if you enjoy",
    heads: 'Heads up',
    courses: 'Some courses',
    careers: 'Careers',
    try: 'Try it this weekend',
    min: 'min',
    projects: 'Real projects on GitHub',
    loading: 'Loading projects...',
    error: "Couldn't load projects from GitHub. Try again later.",
    stars: 'stars',
    resources: 'Free resources',
    official: 'Official program page',
    notFound: 'Major not found.'
  },
  ar: {
    back: '→ كل التخصصات',
    love: 'ستحبه إن كنت تستمتع بـ',
    heads: 'تنبيه',
    courses: 'بعض المقررات',
    careers: 'الوظائف',
    try: 'جرّبه في نهاية الأسبوع',
    min: 'دقيقة',
    projects: 'مشاريع حقيقية على GitHub',
    loading: 'جارٍ تحميل المشاريع...',
    error: 'تعذّر تحميل المشاريع من GitHub. حاول لاحقاً.',
    stars: 'نجمة',
    resources: 'مصادر مجانية',
    official: 'صفحة البرنامج الرسمية',
    notFound: 'التخصص غير موجود.'
  }
};

export default function MajorDetail() {
  const { id } = useParams();
  const { lang } = useLanguage();
  const t = text[lang];

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const major = majors.find((m) => m.id === id);

  // get popular open source projects for this major from the github api
  useEffect(() => {
    if (!githubTopics[id]) return;
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(false);
        const query = encodeURIComponent('topic:' + githubTopics[id] + ' stars:>1000');
        const response = await fetch('https://api.github.com/search/repositories?q=' + query + '&sort=stars&per_page=8');
        if (!response.ok) {
          throw new Error('GitHub error ' + response.status);
        }
        const data = await response.json();
        // skip repos with bad words in the name (this site is for students)
        const clean = data.items.filter((repo) => !/fuck|shit/i.test(repo.full_name));
        setProjects(clean.slice(0, 6));
      } catch (err) {
        console.log(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [id]);

  if (!major) {
    return <p className="page">{t.notFound}</p>;
  }

  const majorTasters = tasters.filter((taster) => taster.major === id);
  // resources made for this major first, the general ones after
  const majorResources = resources
    .filter((r) => r.majors.includes(id))
    .sort((a, b) => a.majors.length - b.majors.length)
    .slice(0, 6);

  return (
    <div className="page">
      <Link to="/majors">{t.back}</Link>

      <section className={'major-header ' + id}>
        <span className="label">{major.short[lang]}</span>
        <h1>{major.name[lang]}</h1>
        <p className="lead">{major.tagline[lang]}</p>
      </section>

      <p>{major.about[lang]}</p>

      <div className="two-columns">
        <div className="box">
          <h3>{t.love}</h3>
          <ul>
            {major.youllLove[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="box warning">
          <h3>{t.heads}</h3>
          <p>{major.heads[lang]}</p>
        </div>
      </div>

      <div className="two-columns">
        <div>
          <h2>{t.courses}</h2>
          <ul>
            {major.courses.map((course) => (
              <li key={course.en}>
                {course.code && <strong>{course.code} </strong>}
                {course[lang]}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{t.careers}</h2>
          <ul>
            {major.careers[lang].map((career) => (
              <li key={career}>{career}</li>
            ))}
          </ul>
        </div>
      </div>

      <h2>{t.try}</h2>
      <div className="grid">
        {majorTasters.map((taster) => {
          const link = resources.find((r) => r.id === taster.resource);
          return (
            <div key={taster.id} className="card">
              <p className="small">{taster.minutes} {t.min}</p>
              <h3>{taster.title[lang]}</h3>
              <ol>
                {taster.steps[lang].map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <a href={link.url} target="_blank" rel="noreferrer">{link.title[lang]} ↗</a>
            </div>
          );
        })}
      </div>

      <h2>{t.projects}</h2>
      {loading && <p>{t.loading}</p>}
      {error && <p className="error">{t.error}</p>}
      {!loading && !error && (
        <div className="grid">
          {projects.map((repo) => (
            <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="card">
              <h3 dir="ltr">{repo.full_name}</h3>
              <p dir="ltr">{repo.description}</p>
              <p className="small">★ {repo.stargazers_count.toLocaleString()} {t.stars}</p>
            </a>
          ))}
        </div>
      )}

      <h2>{t.resources}</h2>
      <div className="grid">
        {majorResources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>

      <p>
        <a href={major.source} target="_blank" rel="noreferrer">{t.official} ↗</a>
      </p>
    </div>
  );
}
