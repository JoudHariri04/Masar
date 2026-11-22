import { useState } from 'react';
import { Link } from 'react-router';
import questions from '../data/quiz.json';
import majors from '../data/majors.json';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { saveResult } from '../storage';

const text = {
  en: {
    question: 'Question',
    of: 'of',
    back: 'Back',
    next: 'Next',
    finish: 'See my result',
    pick: 'Pick an answer first.',
    resultTitle: 'Your closest major is',
    resultNote: 'This is based only on your answers. Read about your top two majors before you decide.',
    learn: 'Learn about this major',
    again: 'Take the quiz again',
    saved: 'Saved to your profile.',
    loginToSave: 'Log in to save your result.'
  },
  ar: {
    question: 'السؤال',
    of: 'من',
    back: 'السابق',
    next: 'التالي',
    finish: 'اعرض نتيجتي',
    pick: 'اختر إجابة أولاً.',
    resultTitle: 'أقرب تخصص لك هو',
    resultNote: 'النتيجة مبنية على إجاباتك فقط. اقرأ عن أقرب تخصصين لك قبل أن تقرر.',
    learn: 'تعرّف على هذا التخصص',
    again: 'أعد الاختبار',
    saved: 'تم الحفظ في ملفك.',
    loginToSave: 'سجّل الدخول لحفظ نتيجتك.'
  }
};

// adds up the points for each major and turns them into percentages
function calculateScores(answers) {
  const points = { cs: 0, it: 0, is: 0, cyber: 0 };
  answers.forEach((answerIndex, questionIndex) => {
    const option = questions[questionIndex].options[answerIndex];
    for (const majorId in option.points) {
      points[majorId] += option.points[majorId];
    }
  });
  const total = points.cs + points.it + points.is + points.cyber;
  const scores = {};
  for (const majorId in points) {
    scores[majorId] = Math.round((points[majorId] / total) * 100);
  }
  return scores;
}

export default function Quiz() {
  const { user } = useAuth();
  const { lang } = useLanguage();
  const t = text[lang];

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]); // answers[0] = index of the option picked in question 1
  const [scores, setScores] = useState(null);
  const [error, setError] = useState('');

  function choose(optionIndex) {
    const newAnswers = [...answers];
    newAnswers[current] = optionIndex;
    setAnswers(newAnswers);
    setError('');
  }

  function next() {
    if (answers[current] === undefined) {
      setError(t.pick);
      return;
    }
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      // last question, show the result
      const result = calculateScores(answers);
      setScores(result);
      if (user) {
        saveResult(user.uid, { scores: result, date: new Date().toLocaleDateString() });
      }
    }
  }

  function restart() {
    setCurrent(0);
    setAnswers([]);
    setScores(null);
  }

  // ----- result screen -----
  if (scores) {
    // sort the majors from highest score to lowest
    const sorted = [...majors].sort((a, b) => scores[b.id] - scores[a.id]);
    const top = sorted[0];

    return (
      <div className="page quiz">
        <h1>{t.resultTitle} {top.name[lang]}</h1>
        <p className="lead">{t.resultNote}</p>

        <div className="box">
          {sorted.map((major) => (
            <div key={major.id} className="score">
              <div className="score-label">
                <span>{major.name[lang]}</span>
                <strong>{scores[major.id]}%</strong>
              </div>
              <div className="bar">
                <div className={'bar-fill ' + major.id} style={{ width: scores[major.id] + '%' }}></div>
              </div>
            </div>
          ))}
        </div>

        <p>{user ? t.saved : <Link to="/login">{t.loginToSave}</Link>}</p>
        <div className="buttons">
          <Link to={'/majors/' + top.id} className="btn btn-main">{t.learn}</Link>
          <button className="btn" onClick={restart}>{t.again}</button>
        </div>
      </div>
    );
  }

  // ----- question screen -----
  const question = questions[current];

  return (
    <div className="page quiz">
      <p className="label">
        {t.question} {current + 1} {t.of} {questions.length}
      </p>
      <div className="bar">
        <div className="bar-fill" style={{ width: ((current + 1) / questions.length) * 100 + '%' }}></div>
      </div>

      <h1>{question.text[lang]}</h1>

      <div className="options">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={answers[current] === index ? 'option selected' : 'option'}
            onClick={() => choose(index)}
          >
            {option[lang]}
          </button>
        ))}
      </div>

      {error && <p className="error">{error}</p>}

      <div className="buttons">
        <button className="btn" onClick={() => setCurrent(current - 1)} disabled={current === 0}>
          {t.back}
        </button>
        <button className="btn btn-main" onClick={next}>
          {current === questions.length - 1 ? t.finish : t.next}
        </button>
      </div>
    </div>
  );
}
